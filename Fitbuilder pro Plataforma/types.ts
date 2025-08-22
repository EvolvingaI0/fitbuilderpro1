
export enum Goal {
  LOSE_WEIGHT = 'Perder Peso',
  GAIN_MUSCLE = 'Ganhar Massa Muscular',
  MAINTAIN = 'Manter Peso',
}

export enum ActivityLevel {
  LOW = 'Baixo (sedentário)',
  MEDIUM = 'Médio (exercício 1-3 dias/semana)',
  HIGH = 'Alto (exercício 4-5 dias/semana)',
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // For mock auth
  role: 'user' | 'admin';
  age: number;
  weight: number;
  height: number;
  goal: Goal;
  activityLevel: ActivityLevel;
  dietaryRestrictions: string[];
  targetWeight: number;
  createdAt: string; // ISO string
  isBanned?: boolean;
  waterIntake: {
      current: number; // in ml
      goal: number; // in ml
  };
  profilePictureUrl?: string; // New field for profile picture
}

export interface Meal {
  name: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  ingredients: string[];
}

export interface DailyDiet {
  day: string;
  meals: Meal[];
  totalCalories: number;
}

export interface DietPlan {
  weeklyDiet: DailyDiet[];
}

export interface WorkoutExercise {
  name: string;
  sets: number;
  reps: string;
}

export interface DailyWorkout {
  day: string;
  focus: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutPlan {
  weeklyWorkout: DailyWorkout[];
}

export interface FitnessPlan {
  dietPlan: DietPlan;
  workoutPlan: WorkoutPlan;
}

export interface ProgressEntry {
  date: string; // ISO string
  weight: number;
}