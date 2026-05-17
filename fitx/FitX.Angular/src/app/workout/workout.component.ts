import { Component, OnInit } from '@angular/core';
import { ApiService } from '../shared/services/api.service';
import { Workout } from '../shared/models/models';

@Component({
  selector: 'app-workout',
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>Workouts 🏋️</h2>
          <p>Track and manage your workout sessions.</p>
        </div>
        <button class="btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : '+ Log Workout' }}
        </button>
      </div>

      <!-- Add Workout Form -->
      <div class="form-card" *ngIf="showForm">
        <h3>Log New Workout</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Title</label>
            <input [(ngModel)]="form.title" placeholder="e.g. Morning Run" />
          </div>
          <div class="form-group">
            <label>Type</label>
            <select [(ngModel)]="form.type">
              <option>Cardio</option>
              <option>Strength</option>
              <option>Yoga</option>
              <option>HIIT</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Duration (minutes)</label>
            <input type="number" [(ngModel)]="form.durationMinutes" />
          </div>
          <div class="form-group">
            <label>Calories Burned</label>
            <input type="number" [(ngModel)]="form.caloriesBurned" />
          </div>
        </div>
        <div class="form-group">
          <label>Notes</label>
          <textarea [(ngModel)]="form.notes" rows="2" placeholder="Optional notes..."></textarea>
        </div>
        <button class="btn-primary" (click)="saveWorkout()">Save Workout</button>
      </div>

      <!-- Workout List -->
      <div class="workout-grid">
        <div class="workout-card" *ngFor="let w of workouts">
          <div class="card-header">
            <span class="type-badge" [ngClass]="w.type.toLowerCase()">{{ w.type }}</span>
            <button class="btn-delete" (click)="deleteWorkout(w.id)">✕</button>
          </div>
          <h4>{{ w.title }}</h4>
          <div class="card-stats">
            <div class="cs-item"><span class="cs-val">{{ w.durationMinutes }}</span><span class="cs-lbl">min</span></div>
            <div class="cs-item"><span class="cs-val">{{ w.caloriesBurned }}</span><span class="cs-lbl">cal</span></div>
            <div class="cs-item"><span class="cs-val">{{ w.exercises?.length || 0 }}</span><span class="cs-lbl">exercises</span></div>
          </div>
          <div class="card-date">{{ w.date | date: 'MMMM d, y' }}</div>
        </div>
      </div>

      <div class="empty-state" *ngIf="workouts.length === 0">
        No workouts logged yet. Click "Log Workout" to get started!
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1100px; margin: 0 auto; padding: 2rem; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h2 { font-size: 1.8rem; font-weight: 700; color: #1a1a2e; margin: 0; }
    .page-header p { color: #666; margin: 0.25rem 0 0; }
    .btn-primary { padding: 0.65rem 1.5rem; background: #4f46e5; color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 0.9rem; }
    .btn-primary:hover { background: #4338ca; }
    .form-card { background: white; padding: 1.5rem; border-radius: 16px; margin-bottom: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .form-card h3 { margin: 0 0 1.25rem; font-size: 1.1rem; color: #1a1a2e; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; font-size: 0.85rem; font-weight: 500; color: #444; margin-bottom: 0.4rem; }
    input, select, textarea { width: 100%; padding: 0.65rem 0.9rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.95rem; box-sizing: border-box; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: #4f46e5; }
    .workout-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
    .workout-card { background: white; padding: 1.25rem; border-radius: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
    .type-badge { padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; background: #e0e7ff; color: #4338ca; }
    .type-badge.cardio { background: #fef3c7; color: #d97706; }
    .type-badge.strength { background: #d1fae5; color: #059669; }
    .type-badge.yoga { background: #fce7f3; color: #db2777; }
    .type-badge.hiit { background: #fee2e2; color: #dc2626; }
    .btn-delete { background: none; border: none; color: #ccc; cursor: pointer; font-size: 1rem; padding: 0; }
    .btn-delete:hover { color: #e53e3e; }
    .workout-card h4 { margin: 0 0 1rem; font-size: 1.05rem; color: #1a1a2e; font-weight: 600; }
    .card-stats { display: flex; gap: 1.5rem; margin-bottom: 1rem; }
    .cs-item { display: flex; flex-direction: column; }
    .cs-val { font-size: 1.3rem; font-weight: 700; color: #1a1a2e; }
    .cs-lbl { font-size: 0.75rem; color: #888; }
    .card-date { font-size: 0.8rem; color: #aaa; }
    .empty-state { text-align: center; padding: 3rem; color: #888; background: white; border-radius: 16px; }
  `]
})
export class WorkoutComponent implements OnInit {
  workouts: Workout[] = [];
  showForm = false;
  form = { title: '', type: 'Cardio', durationMinutes: 30, caloriesBurned: 0, notes: '' };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadWorkouts();
  }

  loadWorkouts(): void {
    this.api.getWorkouts().subscribe(data => this.workouts = data);
  }

  saveWorkout(): void {
    this.api.createWorkout({ ...this.form, exercises: [] }).subscribe(() => {
      this.showForm = false;
      this.form = { title: '', type: 'Cardio', durationMinutes: 30, caloriesBurned: 0, notes: '' };
      this.loadWorkouts();
    });
  }

  deleteWorkout(id: number): void {
    if (confirm('Delete this workout?')) {
      this.api.deleteWorkout(id).subscribe(() => this.loadWorkouts());
    }
  }
}
