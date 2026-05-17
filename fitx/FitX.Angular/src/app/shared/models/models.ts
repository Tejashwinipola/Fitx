export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}

export interface Workout {
  id: number;
  title: string;
  type: string;
  durationMinutes: number;
  caloriesBurned: number;
  notes: string;
  date: string;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weightKg: number;
}

export interface Goal {
  id: number;
  title: string;
  type: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  isCompleted: boolean;
  createdAt: string;
}

export interface NutritionPlan {
  id: number;
  name: string;
  description: string;
  goal: string;
  caloriesPerDay: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

export interface NutritionLog {
  id: number;
  mealName: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  loggedAt: string;
}
