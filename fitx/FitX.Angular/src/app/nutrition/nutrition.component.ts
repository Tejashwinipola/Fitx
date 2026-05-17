import { Component, OnInit } from '@angular/core';
import { ApiService } from '../shared/services/api.service';
import { NutritionPlan, NutritionLog } from '../shared/models/models';

@Component({
  selector: 'app-nutrition',
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h2>Nutrition 🥗</h2>
          <p>Track your meals and explore nutrition plans.</p>
        </div>
        <button class="btn-primary" (click)="showLogForm = !showLogForm">
          {{ showLogForm ? 'Cancel' : '+ Log Meal' }}
        </button>
      </div>

      <!-- Log Meal Form -->
      <div class="form-card" *ngIf="showLogForm">
        <h3>Log a Meal</h3>
        <div class="form-group">
          <label>Meal Name</label>
          <input [(ngModel)]="logForm.mealName" placeholder="e.g. Breakfast - Oats" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Calories</label>
            <input type="number" [(ngModel)]="logForm.calories" />
          </div>
          <div class="form-group">
            <label>Protein (g)</label>
            <input type="number" [(ngModel)]="logForm.proteinGrams" />
          </div>
          <div class="form-group">
            <label>Carbs (g)</label>
            <input type="number" [(ngModel)]="logForm.carbsGrams" />
          </div>
          <div class="form-group">
            <label>Fat (g)</label>
            <input type="number" [(ngModel)]="logForm.fatGrams" />
          </div>
        </div>
        <button class="btn-primary" (click)="logMeal()">Log Meal</button>
      </div>

      <!-- Today's Summary -->
      <div class="summary-bar" *ngIf="todayLogs.length > 0">
        <div class="summary-item">
          <span class="s-val">{{ totalCaloriesToday }}</span>
          <span class="s-lbl">Calories Today</span>
        </div>
        <div class="summary-item">
          <span class="s-val">{{ totalProteinToday }}g</span>
          <span class="s-lbl">Protein</span>
        </div>
        <div class="summary-item">
          <span class="s-val">{{ totalCarbsToday }}g</span>
          <span class="s-lbl">Carbs</span>
        </div>
        <div class="summary-item">
          <span class="s-val">{{ totalFatToday }}g</span>
          <span class="s-lbl">Fat</span>
        </div>
      </div>

      <div class="two-col">
        <!-- Today's Logs -->
        <div>
          <h3>Today's Meals</h3>
          <div class="log-list">
            <div class="log-item" *ngFor="let log of todayLogs">
              <span class="meal-name">{{ log.mealName }}</span>
              <span class="meal-cals">{{ log.calories }} cal</span>
            </div>
          </div>
          <div class="empty-state" *ngIf="todayLogs.length === 0">No meals logged today.</div>
        </div>

        <!-- Nutrition Plans -->
        <div>
          <h3>Nutrition Plans</h3>
          <div class="plan-list">
            <div class="plan-card" *ngFor="let plan of plans">
              <div class="plan-header">
                <h4>{{ plan.name }}</h4>
                <span class="goal-tag">{{ plan.goal }}</span>
              </div>
              <p>{{ plan.description }}</p>
              <div class="plan-macros">
                <span>🔥 {{ plan.caloriesPerDay }} cal/day</span>
                <span>🥩 {{ plan.proteinGrams }}g protein</span>
                <span>🌾 {{ plan.carbsGrams }}g carbs</span>
              </div>
            </div>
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
    .btn-primary { padding: 0.65rem 1.5rem; background: #4f46e5; color: white; border: none; border-radius: 10px; font-weight: 600; cursor: pointer; }
    .form-card { background: white; padding: 1.5rem; border-radius: 16px; margin-bottom: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .form-card h3 { margin: 0 0 1.25rem; }
    .form-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; font-size: 0.85rem; font-weight: 500; color: #444; margin-bottom: 0.4rem; }
    input { width: 100%; padding: 0.65rem 0.9rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.95rem; box-sizing: border-box; }
    input:focus { outline: none; border-color: #4f46e5; }
    .summary-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; background: white; padding: 1.25rem; border-radius: 16px; margin-bottom: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .summary-item { text-align: center; }
    .s-val { display: block; font-size: 1.5rem; font-weight: 700; color: #1a1a2e; }
    .s-lbl { font-size: 0.8rem; color: #888; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    h3 { font-size: 1.1rem; font-weight: 600; color: #1a1a2e; margin-bottom: 1rem; }
    .log-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .log-item { display: flex; justify-content: space-between; padding: 0.75rem 1rem; background: white; border-radius: 10px; font-size: 0.9rem; }
    .meal-name { color: #333; }
    .meal-cals { font-weight: 600; color: #4f46e5; }
    .plan-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .plan-card { background: white; padding: 1.25rem; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
    .plan-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .plan-header h4 { margin: 0; font-size: 1rem; color: #1a1a2e; }
    .goal-tag { font-size: 0.75rem; padding: 0.2rem 0.65rem; background: #e0e7ff; color: #4338ca; border-radius: 20px; font-weight: 500; }
    .plan-card p { font-size: 0.85rem; color: #666; margin: 0 0 0.75rem; }
    .plan-macros { display: flex; gap: 1rem; font-size: 0.8rem; color: #555; flex-wrap: wrap; }
    .empty-state { color: #888; padding: 1.5rem; text-align: center; background: white; border-radius: 12px; }
  `]
})
export class NutritionComponent implements OnInit {
  plans: NutritionPlan[] = [];
  todayLogs: NutritionLog[] = [];
  showLogForm = false;
  logForm = { mealName: '', calories: 0, proteinGrams: 0, carbsGrams: 0, fatGrams: 0 };

  get totalCaloriesToday() { return this.todayLogs.reduce((s, l) => s + l.calories, 0); }
  get totalProteinToday() { return this.todayLogs.reduce((s, l) => s + l.proteinGrams, 0); }
  get totalCarbsToday() { return this.todayLogs.reduce((s, l) => s + l.carbsGrams, 0); }
  get totalFatToday() { return this.todayLogs.reduce((s, l) => s + l.fatGrams, 0); }

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getNutritionPlans().subscribe(p => this.plans = p);
    this.api.getNutritionLogs().subscribe(l => this.todayLogs = l);
  }

  logMeal(): void {
    this.api.logMeal(this.logForm).subscribe(log => {
      this.todayLogs = [log, ...this.todayLogs];
      this.showLogForm = false;
      this.logForm = { mealName: '', calories: 0, proteinGrams: 0, carbsGrams: 0, fatGrams: 0 };
    });
  }
}
