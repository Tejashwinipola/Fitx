import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Workout, Goal, NutritionPlan, NutritionLog } from '../models/models';

const BASE = 'https://localhost:7001/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // ── Workouts ──────────────────────────────────────────────────
  getWorkouts(): Observable<Workout[]> {
    return this.http.get<Workout[]>(`${BASE}/workouts`);
  }

  createWorkout(data: Partial<Workout>): Observable<Workout> {
    return this.http.post<Workout>(`${BASE}/workouts`, data);
  }

  updateWorkout(id: number, data: Partial<Workout>): Observable<void> {
    return this.http.put<void>(`${BASE}/workouts/${id}`, data);
  }

  deleteWorkout(id: number): Observable<void> {
    return this.http.delete<void>(`${BASE}/workouts/${id}`);
  }

  // ── Goals ─────────────────────────────────────────────────────
  getGoals(): Observable<Goal[]> {
    return this.http.get<Goal[]>(`${BASE}/goals`);
  }

  createGoal(data: Partial<Goal>): Observable<Goal> {
    return this.http.post<Goal>(`${BASE}/goals`, data);
  }

  updateGoalProgress(id: number, currentValue: number): Observable<void> {
    return this.http.put<void>(`${BASE}/goals/${id}/progress`, { currentValue });
  }

  deleteGoal(id: number): Observable<void> {
    return this.http.delete<void>(`${BASE}/goals/${id}`);
  }

  // ── Nutrition ─────────────────────────────────────────────────
  getNutritionPlans(): Observable<NutritionPlan[]> {
    return this.http.get<NutritionPlan[]>(`${BASE}/nutrition/plans`);
  }

  getNutritionLogs(date?: string): Observable<NutritionLog[]> {
    const params = date ? `?date=${date}` : '';
    return this.http.get<NutritionLog[]>(`${BASE}/nutrition/logs${params}`);
  }

  logMeal(data: Partial<NutritionLog>): Observable<NutritionLog> {
    return this.http.post<NutritionLog>(`${BASE}/nutrition/log`, data);
  }

  // ── Admin ─────────────────────────────────────────────────────
  getAdminUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${BASE}/admin/users`);
  }

  deactivateUser(id: number): Observable<void> {
    return this.http.delete<void>(`${BASE}/admin/users/${id}`);
  }

  createNutritionPlan(data: Partial<NutritionPlan>): Observable<NutritionPlan> {
    return this.http.post<NutritionPlan>(`${BASE}/admin/plans`, data);
  }
}
