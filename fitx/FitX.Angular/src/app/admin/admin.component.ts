import { Component, OnInit } from '@angular/core';
import { ApiService } from '../shared/services/api.service';

@Component({
  selector: 'app-admin',
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>Admin Panel ⚙️</h2>
          <p>Manage users and nutrition content.</p>
        </div>
      </div>

      <div class="tabs">
        <button [ngClass]="{'active': tab === 'users'}" (click)="tab = 'users'">Users</button>
        <button [ngClass]="{'active': tab === 'plans'}" (click)="tab = 'plans'">Nutrition Plans</button>
      </div>

      <!-- Users Tab -->
      <div *ngIf="tab === 'users'">
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Workouts</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td><span class="role-tag" [ngClass]="user.role.toLowerCase()">{{ user.role }}</span></td>
              <td>{{ user.workoutCount }}</td>
              <td>{{ user.createdAt | date: 'MMM d, y' }}</td>
              <td><span class="status-tag" [ngClass]="user.isActive ? 'active' : 'inactive'">{{ user.isActive ? 'Active' : 'Inactive' }}</span></td>
              <td>
                <button class="btn-danger" *ngIf="user.isActive" (click)="deactivateUser(user.id)">Deactivate</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Plans Tab -->
      <div *ngIf="tab === 'plans'">
        <button class="btn-primary" (click)="showPlanForm = !showPlanForm" style="margin-bottom: 1.5rem;">
          {{ showPlanForm ? 'Cancel' : '+ Create Plan' }}
        </button>

        <div class="form-card" *ngIf="showPlanForm">
          <div class="form-row">
            <div class="form-group">
              <label>Plan Name</label>
              <input [(ngModel)]="planForm.name" placeholder="e.g. Weight Loss Plan" />
            </div>
            <div class="form-group">
              <label>Goal</label>
              <select [(ngModel)]="planForm.goal">
                <option>WeightLoss</option>
                <option>MuscleGain</option>
                <option>Maintenance</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <input [(ngModel)]="planForm.description" placeholder="Brief description of the plan" />
          </div>
          <div class="form-row-4">
            <div class="form-group">
              <label>Calories/Day</label>
              <input type="number" [(ngModel)]="planForm.caloriesPerDay" />
            </div>
            <div class="form-group">
              <label>Protein (g)</label>
              <input type="number" [(ngModel)]="planForm.proteinGrams" />
            </div>
            <div class="form-group">
              <label>Carbs (g)</label>
              <input type="number" [(ngModel)]="planForm.carbsGrams" />
            </div>
            <div class="form-group">
              <label>Fat (g)</label>
              <input type="number" [(ngModel)]="planForm.fatGrams" />
            </div>
          </div>
          <button class="btn-primary" (click)="createPlan()">Create Plan</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1100px; margin: 0 auto; padding: 2rem; }
    .page-header h2 { font-size: 1.8rem; font-weight: 700; color: #1a1a2e; margin: 0; }
    .page-header p { color: #666; margin: 0.25rem 0 0 0; margin-bottom: 1.5rem; }
    .tabs { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
    .tabs button { padding: 0.6rem 1.25rem; border: 1.5px solid #e2e8f0; background: white; border-radius: 10px; cursor: pointer; font-size: 0.9rem; font-weight: 500; color: #666; }
    .tabs button.active { background: #4f46e5; color: white; border-color: #4f46e5; }
    .data-table { width: 100%; border-collapse: collapse; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .data-table th { padding: 1rem 1.25rem; background: #f8fafc; text-align: left; font-size: 0.8rem; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: 0.05em; }
    .data-table td { padding: 1rem 1.25rem; border-top: 1px solid #f0f4f8; font-size: 0.9rem; color: #333; }
    .role-tag { padding: 0.2rem 0.65rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; background: #e0e7ff; color: #4338ca; }
    .role-tag.admin { background: #fef3c7; color: #d97706; }
    .status-tag { font-size: 0.8rem; font-weight: 600; }
    .status-tag.active { color: #059669; }
    .status-tag.inactive { color: #e53e3e; }
    .btn-danger { padding: 0.35rem 0.85rem; background: #fee2e2; color: #dc2626; border: none; border-radius: 8px; font-size: 0.8rem; cursor: pointer; font-weight: 500; }
    .btn-primary { padding: 0.65rem 1.5rem; background: #4f46e5; color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; }
    .form-card { background: white; padding: 1.5rem; border-radius: 16px; margin-bottom: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-row-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; font-size: 0.85rem; font-weight: 500; color: #444; margin-bottom: 0.4rem; }
    input, select { width: 100%; padding: 0.65rem 0.9rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.95rem; box-sizing: border-box; }
    input:focus, select:focus { outline: none; border-color: #4f46e5; }
  `]
})
export class AdminComponent implements OnInit {
  tab = 'users';
  users: any[] = [];
  showPlanForm = false;
  planForm = { name: '', description: '', goal: 'WeightLoss', caloriesPerDay: 2000, proteinGrams: 150, carbsGrams: 200, fatGrams: 60 };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getAdminUsers().subscribe(u => this.users = u);
  }

  deactivateUser(id: number): void {
    if (confirm('Deactivate this user?')) {
      this.api.deactivateUser(id).subscribe(() => {
        this.users = this.users.map(u => u.id === id ? { ...u, isActive: false } : u);
      });
    }
  }

  createPlan(): void {
    this.api.createNutritionPlan(this.planForm).subscribe(() => {
      this.showPlanForm = false;
    });
  }
}
