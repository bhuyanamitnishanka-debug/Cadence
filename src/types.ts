export type HabitCategory =
  | 'Health'
  | 'Focus'
  | 'Learning'
  | 'Mindfulness'
  | 'Craft';

export type TimeOfDay = 'Morning' | 'Afternoon' | 'Evening' | 'Anytime';

export type HabitType = 'boolean' | 'numeric';

export type NavTab = 'today' | 'progress' | 'habits' | 'journal';

export type DateRangeKey = '7d' | '30d' | '90d' | 'all';

export type TaskPriority = 'high' | 'normal';

export interface Habit {
  id: string;
  name: string;
  description?: string;
  category: HabitCategory;
  timeOfDay: TimeOfDay;
  type: HabitType;
  targetValue?: number;
  unit?: string;
  stepSize?: number;
  /** Weekday indices: 0 = Sun, 1 = Mon, ... 6 = Sat */
  scheduleDays: number[];
  createdAt: string; // YYYY-MM-DD
  archived: boolean;
}

export type HabitLogValue = boolean | number;

export interface DailyLog {
  habitValues: Record<string, HabitLogValue>;
  note: string;
}

export interface Task {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  priority: TaskPriority;
  createdAt: number;
}

export interface AppState {
  version: number;
  habits: Habit[];
  logs: Record<string, DailyLog>;
  tasks: Task[];
  seeded: boolean;
}

export const CATEGORIES: HabitCategory[] = [
  'Health',
  'Focus',
  'Learning',
  'Mindfulness',
  'Craft',
];

export const TIMES_OF_DAY: TimeOfDay[] = [
  'Morning',
  'Afternoon',
  'Evening',
  'Anytime',
];

export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const WEEKDAY_SHORT = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const;
export const STORAGE_KEY = 'cadence_v1_state';
export const CURRENT_VERSION = 1;
