import {
  AppState,
  CATEGORIES,
  DateRangeKey,
  Habit,
  HabitCategory,
  HabitLogValue,
} from '../types';
import { addDays, diffDays, getDateSeries, getDayOfWeek, getTodayISO } from './date';

export function isHabitScheduledOnDate(habit: Habit, iso: string): boolean {
  if (habit.archived) return false;
  if (iso < habit.createdAt) return false;
  const weekday = getDayOfWeek(iso);
  return habit.scheduleDays.includes(weekday);
}

export function getHabitProgressFraction(
  habit: Habit,
  value: HabitLogValue | undefined
): number {
  if (value === undefined) return 0;
  if (habit.type === 'boolean') {
    return value === true ? 1 : 0;
  }
  const target = Math.max(1, habit.targetValue || 1);
  const num = typeof value === 'number' ? value : value ? target : 0;
  return Math.max(0, Math.min(1, num / target));
}

export function isHabitCompleted(
  habit: Habit,
  value: HabitLogValue | undefined
): boolean {
  return getHabitProgressFraction(habit, value) >= 1;
}

export interface DaySummary {
  iso: string;
  scheduledCount: number;
  completedCount: number;
  /** Average fractional completion (0..1) across scheduled habits */
  ratio: number;
  /** Rounded percentage 0..100 */
  percent: number;
  hasNote: boolean;
}

export function getDaySummary(
  state: AppState,
  iso: string,
  categoryFilter: HabitCategory | 'All' = 'All'
): DaySummary {
  const scheduled = state.habits.filter(
    (h) =>
      isHabitScheduledOnDate(h, iso) &&
      (categoryFilter === 'All' || h.category === categoryFilter)
  );
  const dayLog = state.logs[iso];
  let completedCount = 0;
  let totalFraction = 0;

  for (const habit of scheduled) {
    const val = dayLog?.habitValues?.[habit.id];
    const frac = getHabitProgressFraction(habit, val);
    totalFraction += frac;
    if (frac >= 1) completedCount += 1;
  }

  const ratio = scheduled.length > 0 ? totalFraction / scheduled.length : 0;
  return {
    iso,
    scheduledCount: scheduled.length,
    completedCount,
    ratio,
    percent: Math.round(ratio * 100),
    hasNote: Boolean(dayLog?.note?.trim()),
  };
}

export interface HabitStreakStats {
  currentStreak: number;
  bestStreak: number;
  totalCompletions: number;
  scheduledInRange: number;
  completedInRange: number;
  completionRate: number; // 0..100
}

export function getHabitStats(
  state: AppState,
  habit: Habit,
  rangeStartISO: string,
  endISO: string = getTodayISO()
): HabitStreakStats {
  // Walk back from endISO to compute current streak (honoring scheduled weekdays)
  let currentStreak = 0;
  const maxLookback = Math.max(0, Math.min(365, diffDays(habit.createdAt, endISO)));

  for (let i = 0; i <= maxLookback; i++) {
    const iso = addDays(endISO, -i);
    if (!habit.scheduleDays.includes(getDayOfWeek(iso))) continue;
    const val = state.logs[iso]?.habitValues?.[habit.id];
    const done = isHabitCompleted(habit, val);
    if (done) {
      currentStreak += 1;
    } else if (i === 0 && endISO === getTodayISO()) {
      // Do not break current streak just because today isn't finished yet
      continue;
    } else {
      break;
    }
  }

  // Compute best streak & total completions from createdAt through endISO
  const allStart = habit.createdAt <= endISO ? habit.createdAt : endISO;
  const allDates = getDateSeries(allStart, endISO);
  let bestStreak = 0;
  let running = 0;
  let totalCompletions = 0;
  let scheduledInRange = 0;
  let completedInRange = 0;

  for (const iso of allDates) {
    if (!habit.scheduleDays.includes(getDayOfWeek(iso))) continue;
    const val = state.logs[iso]?.habitValues?.[habit.id];
    const done = isHabitCompleted(habit, val);
    if (done) {
      running += 1;
      totalCompletions += 1;
      if (running > bestStreak) bestStreak = running;
    } else if (iso !== getTodayISO()) {
      running = 0;
    }

    if (iso >= rangeStartISO && iso <= endISO) {
      scheduledInRange += 1;
      if (done) completedInRange += 1;
    }
  }

  const completionRate =
    scheduledInRange > 0 ? Math.round((completedInRange / scheduledInRange) * 100) : 0;

  return {
    currentStreak,
    bestStreak,
    totalCompletions,
    scheduledInRange,
    completedInRange,
    completionRate,
  };
}

export function getRangeStartISO(range: DateRangeKey, state: AppState): string {
  const todayISO = getTodayISO();
  if (range === '7d') return addDays(todayISO, -6);
  if (range === '30d') return addDays(todayISO, -29);
  if (range === '90d') return addDays(todayISO, -89);

  // 'all': earliest habit createdAt or log date, bounded cleanly
  const candidates: string[] = [];
  for (const h of state.habits) {
    if (h.createdAt) candidates.push(h.createdAt);
  }
  for (const iso of Object.keys(state.logs)) {
    candidates.push(iso);
  }
  if (candidates.length === 0) return addDays(todayISO, -29);
  candidates.sort();
  return candidates[0] <= todayISO ? candidates[0] : todayISO;
}

export interface TrendPoint {
  iso: string;
  label: string;
  percent: number;
  movingAvg: number;
  completedCount: number;
  scheduledCount: number;
}

export function getTrendSeries(
  state: AppState,
  range: DateRangeKey,
  categoryFilter: HabitCategory | 'All' = 'All'
): TrendPoint[] {
  const todayISO = getTodayISO();
  const startISO = getRangeStartISO(range, state);
  const dates = getDateSeries(startISO, todayISO);
  const summaries = dates.map((iso) => getDaySummary(state, iso, categoryFilter));

  return summaries.map((s, idx) => {
    const windowStart = Math.max(0, idx - 6);
    const windowSlice = summaries.slice(windowStart, idx + 1);
    const validSlice = windowSlice.filter((w) => w.scheduledCount > 0);
    const movingAvg =
      validSlice.length > 0
        ? Math.round(
            validSlice.reduce((sum, item) => sum + item.percent, 0) / validSlice.length
          )
        : 0;
    const d = new Date(
      Number(s.iso.slice(0, 4)),
      Number(s.iso.slice(5, 7)) - 1,
      Number(s.iso.slice(8, 10))
    );
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return {
      iso: s.iso,
      label,
      percent: s.percent,
      movingAvg,
      completedCount: s.completedCount,
      scheduledCount: s.scheduledCount,
    };
  });
}

export interface CategoryBreakdownItem {
  category: HabitCategory;
  rate: number;
  completedCount: number;
  scheduledCount: number;
  habitCount: number;
}

export function getCategoryBreakdown(
  state: AppState,
  range: DateRangeKey
): CategoryBreakdownItem[] {
  const todayISO = getTodayISO();
  const startISO = getRangeStartISO(range, state);
  const dates = getDateSeries(startISO, todayISO);

  return CATEGORIES.map((category) => {
    const categoryHabits = state.habits.filter(
      (h) => !h.archived && h.category === category
    );
    if (categoryHabits.length === 0) {
      return {
        category,
        rate: 0,
        completedCount: 0,
        scheduledCount: 0,
        habitCount: 0,
      };
    }

    let scheduledCount = 0;
    let completedCount = 0;
    let totalFraction = 0;

    for (const iso of dates) {
      const log = state.logs[iso];
      for (const h of categoryHabits) {
        if (!isHabitScheduledOnDate(h, iso)) continue;
        scheduledCount += 1;
        const frac = getHabitProgressFraction(h, log?.habitValues?.[h.id]);
        totalFraction += frac;
        if (frac >= 1) completedCount += 1;
      }
    }

    return {
      category,
      rate: scheduledCount > 0 ? Math.round((totalFraction / scheduledCount) * 100) : 0,
      completedCount,
      scheduledCount,
      habitCount: categoryHabits.length,
    };
  }).filter((item) => item.habitCount > 0);
}

export interface HeatmapWeek {
  weekStartISO: string;
  monthLabel: string;
  days: (DaySummary & { inFuture: boolean })[];
}

/**
 * Generates 16 aligned Monday–Sunday columns ending with the current week.
 */
export function getHeatmapMatrix(
  state: AppState,
  categoryFilter: HabitCategory | 'All' = 'All',
  weekCount = 16
): HeatmapWeek[] {
  const todayISO = getTodayISO();
  const todayDow = getDayOfWeek(todayISO);
  const mondayOffset = todayDow === 0 ? -6 : 1 - todayDow;
  const currentWeekMonday = addDays(todayISO, mondayOffset);
  const firstMonday = addDays(currentWeekMonday, -(weekCount - 1) * 7);

  let prevMonth = '';
  const weeks: HeatmapWeek[] = [];

  for (let w = 0; w < weekCount; w++) {
    const weekStartISO = addDays(firstMonday, w * 7);
    const d = new Date(
      Number(weekStartISO.slice(0, 4)),
      Number(weekStartISO.slice(5, 7)) - 1,
      Number(weekStartISO.slice(8, 10))
    );
    const month = d.toLocaleDateString('en-US', { month: 'short' });
    const monthLabel = month !== prevMonth ? month : '';
    prevMonth = month;

    const days = Array.from({ length: 7 }, (_, i) => {
      const iso = addDays(weekStartISO, i);
      const inFuture = iso > todayISO;
      const summary = inFuture
        ? {
            iso,
            scheduledCount: 0,
            completedCount: 0,
            ratio: 0,
            percent: 0,
            hasNote: false,
          }
        : getDaySummary(state, iso, categoryFilter);
      return { ...summary, inFuture };
    });

    weeks.push({ weekStartISO, monthLabel, days });
  }

  return weeks;
}

export interface OverallConsistencyStreak {
  current: number;
  best: number;
}

/**
 * Counts consecutive active days where at least 50% of scheduled habits were completed.
 */
export function getOverallConsistencyStreak(
  state: AppState,
  categoryFilter: HabitCategory | 'All' = 'All'
): OverallConsistencyStreak {
  const activeHabits = state.habits.filter(
    (h) => !h.archived && (categoryFilter === 'All' || h.category === categoryFilter)
  );
  if (activeHabits.length === 0) return { current: 0, best: 0 };

  const todayISO = getTodayISO();
  const startISO = getRangeStartISO('all', state);
  const dates = getDateSeries(startISO, todayISO);

  let best = 0;
  let running = 0;

  for (const iso of dates) {
    const summary = getDaySummary(state, iso, categoryFilter);
    if (summary.scheduledCount === 0) continue;
    if (summary.ratio >= 0.5) {
      running += 1;
      if (running > best) best = running;
    } else if (iso !== todayISO) {
      running = 0;
    }
  }

  let current = 0;
  for (let i = dates.length - 1; i >= 0; i--) {
    const iso = dates[i];
    const summary = getDaySummary(state, iso, categoryFilter);
    if (summary.scheduledCount === 0) continue;
    if (summary.ratio >= 0.5) {
      current += 1;
    } else if (iso === todayISO) {
      continue;
    } else {
      break;
    }
  }

  return { current, best };
}
