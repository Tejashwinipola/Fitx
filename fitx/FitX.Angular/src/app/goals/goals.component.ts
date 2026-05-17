import { Component, OnInit } from '@angular/core';
import { ApiService } from '../shared/services/api.service';
import { Goal } from '../shared/models/models';

@Component({
  selector: 'app-goals',
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>Goals 🎯</h2>
          <p>Set and track your fitness goals.</p>
        </div>
        <button class="btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : '+ New Goal' }}
        </button>
      </div>

      <div class="form-card" *ngIf="showForm">
        <h3>Create New Goal</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Goal Title</label>
            <input [(ngModel)]="form.title" placeholder="e.g. Lose 5kg" />
          </div>
          <div class="form-group">
            <label>Type</label>
            <select [(ngModel)]="form.type">
              <option>Weight</option>
              <option>Strength</option>
              <option>Cardio</option>
              <option>Habit</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Target Value</label>
            <input type="number" [(ngModel)]="form.targetValue" />
          </div>
          <div class="form-group">
            <label>Current Value</label>
            <input type="number" [(ngModel)]="form.currentValue" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Unit (e.g. kg, km, reps)</label>
            <input [(ngModel)]="form.unit" placeholder="kg" />
          </div>
          <div class="form-group">
            <label>Deadline</label>
            <input type="date" [(ngModel)]="form.deadline" />
          </div>
        </div>
        <button class="btn-primary" (click)="saveGoal()">Save Goal</button>
      </div>

      <div class="goals-grid">
        <div class="goal-card" *ngFor="let g of goals" [ngClass]="{'completed': g.isCompleted}">
          <div class="goal-header">
            <span class="type-tag">{{ g.type }}</span>
            <button class="btn-delete" (click)="deleteGoal(g.id)">✕</button>
          </div>
          <h4>{{ g.title }}</h4>

          <div class="progress-section">
            <div class="progress-nums">
              <span>{{ g.currentValue }} {{ g.unit }}</span>
              <span>{{ g.targetValue }} {{ g.unit }}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" [style.width.%]="getProgress(g)"></div>
            </div>
            <div class="progress-pct">{{ getProgress(g) | number:'1.0-0' }}%</div>
          </div>

          <div class="goal-footer">
            <span class="deadline">Due: {{ g.deadline | date: 'MMM d, y' }}</span>
            <span class="badge-done" *ngIf="g.isCompleted">✅ Completed</span>
          </div>

          <div class="update-row" *ngIf="!g.isCompleted">
            <input type="number" [(ngModel)]="updateValues[g.id]" [placeholder]="'Update progress (' + g.unit + ')'" />
            <button class="btn-update" (click)="updateProgress(g.id)">Update</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1100px; margin: 0 auto; padding: 2rem; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h2 { font-size: 1.8rem; font-weight: 700; color: #1a1a2e; margin: 0; }
    .page-header p { color: #666; margin: 0.25rem 0 0; }
    .btn-primary { padding: 0.65rem 1.5rem; background: #4f46e5; color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 0.9rem; }
    .form-card { background: white; padding: 1.5rem; border-radius: 16px; margin-bottom: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .form-card h3 { margin: 0 0 1.25rem; font-size: 1.1rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; font-size: 0.85rem; font-weight: 500; color: #444; margin-bottom: 0.4rem; }
    input, select { width: 100%; padding: 0.65rem 0.9rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.95rem; box-sizing: border-box; }
    input:focus, select:focus { outline: none; border-color: #4f46e5; }
    .goals-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem; }
    .goal-card { background: white; padding: 1.25rem; border-radius: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .goal-card.completed { opacity: 0.75; border: 2px solid #10b981; }
    .goal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
    .type-tag { font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.75rem; background: #f0f4ff; color: #4f46e5; border-radius: 20px; }
    .btn-delete { background: none; border: none; color: #ccc; cursor: pointer; font-size: 1rem; }
    .btn-delete:hover { color: #e53e3e; }
    .goal-card h4 { margin: 0 0 1rem; font-size: 1.05rem; color: #1a1a2e; }
    .progress-section { margin-bottom: 1rem; }
    .progress-nums { display: flex; justify-content: space-between; font-size: 0.85rem; color: #666; margin-bottom: 0.4rem; }
    .progress-bar { height: 8px; background: #f0f4f8; border-radius: 4px; overflow: hidden; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #4f46e5, #818cf8); border-radius: 4px; transition: width 0.4s ease; }
    .progress-pct { font-size: 0.8rem; color: #4f46e5; font-weight: 600; margin-top: 0.3rem; text-align: right; }
    .goal-footer { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
    .deadline { font-size: 0.8rem; color: #888; }
    .badge-done { font-size: 0.8rem; color: #059669; font-weight: 600; }
    .update-row { display: flex; gap: 0.5rem; }
    .update-row input { flex: 1; padding: 0.5rem 0.75rem; font-size: 0.85rem; border: 1.5px solid #e2e8f0; border-radius: 8px; }
    .btn-update { padding: 0.5rem 1rem; background: #4f46e5; color: white; border: none; border-radius: 8px; font-size: 0.85rem; cursor: pointer; white-space: nowrap; }
  `]
})
export class GoalsComponent implements OnInit {
  goals: Goal[] = [];
  showForm = false;
  updateValues: { [key: number]: number } = {};
  form = { title: '', type: 'Weight', targetValue: 0, currentValue: 0, unit: 'kg', deadline: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.loadGoals(); }

  loadGoals(): void {
    this.api.getGoals().subscribe(data => this.goals = data);
  }

  getProgress(goal: Goal): number {
    if (goal.targetValue === 0) return 0;
    return Math.min(100, (goal.currentValue / goal.targetValue) * 100);
  }

  saveGoal(): void {
    this.api.createGoal(this.form).subscribe(() => {
      this.showForm = false;
      this.loadGoals();
    });
  }

  updateProgress(id: number): void {
    const val = this.updateValues[id];
    if (val !== undefined) {
      this.api.updateGoalProgress(id, val).subscribe(() => this.loadGoals());
    }
  }

  deleteGoal(id: number): void {
    if (confirm('Delete this goal?')) {
      this.api.deleteGoal(id).subscribe(() => this.loadGoals());
    }
  }
}
