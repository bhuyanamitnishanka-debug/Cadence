import { useEffect } from 'react';
import { Archive, ArchiveRestore, Pencil, Trash2, X } from 'lucide-react';
import { AppState, Habit } from '../types';
import { getHabitProgressFraction, getHabitStats } from '../utils/analytics';
import {
  addDays,
  formatMonthDay,
  formatScheduleLabel,
  getDayOfWeek,
  getTodayISO,
} from '../utils/date';

interface HabitDetailDrawerProps {
  habit: Habit | null;
  state: AppState;
  onClose: () => void;
  onEdit: (habit: Habit) => void;
  onToggleArchive: (habitId: string) => void;
  onDeleteRequest: (habit: Habit) => void;
  onToggleDayLog: (habit: Habit, iso: string) => void;
}

export function HabitDetailDrawer({
  habit,
  state,
  onClose,
  onEdit,
  onToggleArchive,
  onDeleteRequest,
  onToggleDayLog,
}: HabitDetailDrawerProps) {
  useEffect(() => {
    if (!habit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [habit, onClose]);

  if (!habit) return null;

  const todayISO = getTodayISO();
  const rangeStart = addDays(todayISO, -29);
  const stats = getHabitStats(state, habit, rangeStart, todayISO);

  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const iso = addDays(todayISO, -(29 - i));
    const scheduled = habit.scheduleDays.includes(getDayOfWeek(iso));
    const value = state.logs[iso]?.habitValues?.[habit.id];
    const frac = getHabitProgressFraction(habit, value);
    return { iso, scheduled, frac, value };
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="habit-detail-title"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[var(--color-border-hairline)] bg-[var(--color-surface)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border-hairline)] px-6 py-5">
          <div className="min-w-0">
            <p className="text-xs text-[var(--color-ink-muted)]">
              {habit.category} · {habit.timeOfDay} · {formatScheduleLabel(habit.scheduleDays)}
            </p>
            <h2
              id="habit-detail-title"
              className="font-display mt-1 text-2xl font-medium tracking-[-0.02em] text-[var(--color-ink)]"
            >
              {habit.name}
            </h2>
            {habit.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                {habit.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {habit.archived && (
            <div className="mb-6 rounded-lg border border-[#f5dfa3] bg-[var(--color-amber-soft)]/60 px-3.5 py-2.5 text-sm text-[var(--color-amber-data)]">
              Archived — paused from your daily sheet and active trend charts.
            </div>
          )}

          {/* Metric summary strip */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-[var(--color-border-hairline)] pb-6">
            <div>
              <p className="text-xs text-[var(--color-ink-muted)]">Current streak</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[var(--color-ink)]">
                {stats.currentStreak}
                <span className="ml-1 font-sans text-xs font-normal text-[var(--color-ink-muted)]">
                  {stats.currentStreak === 1 ? 'day' : 'days'}
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-ink-muted)]">Best streak</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[var(--color-ink)]">
                {stats.bestStreak}
                <span className="ml-1 font-sans text-xs font-normal text-[var(--color-ink-muted)]">
                  {stats.bestStreak === 1 ? 'day' : 'days'}
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-ink-muted)]">30-day rate</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[var(--color-pine)]">
                {stats.completionRate}%
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-ink-muted)]">Total completed</p>
              <p className="font-mono-num mt-1 text-2xl font-medium text-[var(--color-ink)]">
                {stats.totalCompletions}
              </p>
            </div>
          </div>

          {/* Interactive 30-day history strip */}
          <div className="border-b border-[var(--color-border-hairline)] py-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                Last 30 days
              </h3>
              <span className="text-xs text-[var(--color-ink-muted)]">
                Tap a day to toggle
              </span>
            </div>

            <div className="mt-4 grid grid-cols-10 gap-1.5">
              {last30Days.map((d) => {
                const bg = !d.scheduled
                  ? 'bg-transparent border-dashed border-[var(--color-border-hairline)]'
                  : d.frac >= 1
                  ? 'bg-[var(--color-pine)] border-[var(--color-pine)] text-white'
                  : d.frac > 0
                  ? 'bg-[var(--color-pine-mid)]/45 border-[var(--color-pine-mid)] text-[var(--color-ink)]'
                  : 'bg-[var(--color-surface-subtle)] border-transparent text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)]';
                const statusText = !d.scheduled
                  ? 'Rest day'
                  : d.frac >= 1
                  ? 'Completed'
                  : d.frac > 0
                  ? `${Math.round(d.frac * 100)}%`
                  : 'Missed';
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => onToggleDayLog(habit, d.iso)}
                    title={`${formatMonthDay(d.iso)} — ${statusText}`}
                    aria-label={`${formatMonthDay(d.iso)}: ${statusText}`}
                    className={`font-mono-num flex aspect-square cursor-pointer items-center justify-center rounded-md border text-[10px] transition-transform hover:scale-105 ${bg}`}
                  >
                    {Number(d.iso.slice(8, 10))}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--color-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--color-pine)]" />
                Done
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--color-pine-mid)]/45" />
                Partial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--color-surface-subtle)]" />
                Open
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] border border-dashed border-[var(--color-border-strong)]" />
                Rest
              </span>
            </div>
          </div>

          <div className="py-5 text-xs text-[var(--color-ink-muted)]">
            {habit.type === 'numeric'
              ? `Daily goal: ${habit.targetValue} ${habit.unit ?? 'units'} (step ${habit.stepSize ?? 1})`
              : 'Simple daily check-off habit'}
            {' · '}
            Created {formatMonthDay(habit.createdAt)}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border-hairline)] px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleArchive(habit.id)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-border-hairline)] px-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              {habit.archived ? (
                <>
                  <ArchiveRestore className="h-4 w-4" />
                  <span>Restore</span>
                </>
              ) : (
                <>
                  <Archive className="h-4 w-4" />
                  <span>Archive</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(habit)}
              aria-label="Delete habit"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border-hairline)] text-[var(--color-crimson)] transition-colors hover:bg-[var(--color-crimson-soft)]"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onEdit(habit)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--color-pine)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--color-pine-hover)]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit habit</span>
          </button>
        </div>
      </div>
    </div>
  );
}
