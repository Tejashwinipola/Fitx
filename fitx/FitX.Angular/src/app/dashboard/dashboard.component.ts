import { Component, OnInit } from '@angular/core';
import { ApiService } from '../shared/services/api.service';
import { AuthService } from '../shared/services/auth.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="page">
      <div class="page-header">
        <h2>Welcome back, {{ userName }}! 👋</h2>
        <p>Here's your fitness summary for today.</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">🏋️</div>
          <div class="stat-value">{{ totalWorkouts }}</div>
          <div class="stat-label">Total Workouts</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🔥</div>
          <div class="stat-value">{{ totalCalories }}</div>
          <div class="stat-label">Calories Burned</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-value">{{ activeGoals }}</div>
          <div class="stat-label">Active Goals</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">✅</div>
          <div class="stat-value">{{ completedGoals }}</div>
          <div class="stat-label">Goals Completed</div>
        </div>
      </div>

      <div class="recent-section">
        <h3>Recent Workouts</h3>
        <div class="workout-list" *ngIf="recentWorkouts.length > 0; else noWorkouts">
          <div class="workout-item" *ngFor="let w of recentWorkouts">
            <div class="workout-type-badge" [ngClass]="w.type.toLowerCase()">{{ w.type }}</div>
            <div class="workout-info">
              <span class="workout-title">{{ w.title }}</span>
              <span class="workout-meta">{{ w.durationMinutes }} min · {{ w.caloriesBurned }} cal</span>
            </div>
            <div class="workout-date">{{ w.date | date: 'MMM d' }}</div>
          </div>
        </div>
        <ng-template #noWorkouts>
          <div class="empty-state">No workouts yet. <a routerLink="/workouts">Log your first workout →</a></div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1100px; margin: 0 auto; padding: 2rem; }
    .page-header { margin-bottom: 2rem; }
    .page-header h2 { font-size: 1.8rem; font-weight: 700; color: #1a1a2e; margin: 0; }
    .page-header p { color: #666; margin: 0.5rem 0 0; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2rem; }
    .stat-card { background: white; padding: 1.5rem; border-radius: 16px; text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .stat-icon { font-size: 2rem; margin-bottom: 0.5rem; }
    .stat-value { font-size: 2rem; font-weight: 700; color: #1a1a2e; }
    .stat-label { font-size: 0.85rem; color: #888; margin-top: 0.25rem; }
    .recent-section h3 { font-size: 1.2rem; font-weight: 600; margin-bottom: 1rem; color: #1a1a2e; }
    .workout-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .workout-item { display: flex; align-items: center; gap: 1rem; background: white; padding: 1rem 1.25rem; border-radius: 12px; box-shadow: 0 1px 6px rgba(0,0,0,0.05); }
    .workout-type-badge { padding: 0.3rem 0.75rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; background: #e0e7ff; color: #4338ca; }
    .workout-type-badge.cardio { background: #fef3c7; color: #d97706; }
    .workout-type-badge.strength { background: #d1fae5; color: #059669; }
    .workout-type-badge.yoga { background: #fce7f3; color: #db2777; }
    .workout-info { flex: 1; }
    .workout-title { display: block; font-weight: 500; color: #1a1a2e; }
    .workout-meta { font-size: 0.85rem; color: #888; }
    .workout-date { font-size: 0.85rem; color: #888; }
    .empty-state { color: #888; padding: 2rem; text-align: center; background: white; border-radius: 12px; }
    .empty-state a { color: #4f46e5; text-decoration: none; font-weight: 500; }
  `]
})
export class DashboardComponent implements OnInit {
  userName = '';
  totalWorkouts = 0;
  totalCalories = 0;
  activeGoals = 0;
  completedGoals = 0;
  recentWorkouts: any[] = [];

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit(): void {
    this.auth.currentUser$.subscribe(u => this.userName = u?.name || '');

    this.api.getWorkouts().subscribe(workouts => {
      this.totalWorkouts = workouts.length;
      this.totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
      this.recentWorkouts = workouts.slice(0, 5);
    });

    this.api.getGoals().subscribe(goals => {
      this.activeGoals = goals.filter(g => !g.isCompleted).length;
      this.completedGoals = goals.filter(g => g.isCompleted).length;
    });
  }
}
