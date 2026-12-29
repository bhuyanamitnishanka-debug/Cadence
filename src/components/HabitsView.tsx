import { useMemo, useState } from 'react';
import {
  Archive,
  ArchiveRestore,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { AppState, CATEGORIES, Habit, HabitCategory } from '../types';
import { getHabitStats } from '../utils/analytics';
import { addDays, formatScheduleLabel, getTodayISO } from '../utils/date';

interface HabitsViewProps {
  state: AppState;
  onOpenNewHabit: () => void;
  onEditHabit: (habit: Habit) => void;
  onSelectHabit: (habit: Habit) => void;
  onToggleArchive: (habitId: string) => void;
  onDeleteRequest: (habit: Habit) => void;
}

export function HabitsView({
  state,
  onOpenNewHabit,
  onEditHabit,
  onSelectHabit,
  onToggleArchive,
  onDeleteRequest,
}: HabitsViewProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'active' | 'archived'>('active');
  const [categoryFilter, setCategoryFilter] = useState<HabitCategory | 'All'>('All');

  const todayISO = getTodayISO();
  const thirtyDaysAgo = addDays(todayISO, -29);

  const activeCount = state.habits.filter((h) => !h.archived).length;
  const archivedCount = state.habits.filter((h) => h.archived).length;

  const filteredHabits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.habits.filter((h) => {
      if (statusFilter === 'active' && h.archived) return false;
      if (statusFilter === 'archived' && !h.archived) return false;
      if (categoryFilter !== 'All' && h.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.category.toLowerCase().includes(q) ||
        (h.description?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [state.habits, query, statusFilter, categoryFilter]);

  return (
    <div className="animate-fade-slide space-y-8">
      {/* Masthead */}
      <section className="flex flex-col gap-4 border-b border-[var(--color-border-hairline)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--color-ink)]">
            Habits
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
            Manage your routines, adjust weekly schedules, or pause habits for a season.
          </p>
        </div>

        <div
          role="group"
          aria-label="Habit status"
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-lg bg-[var(--color-surface-subtle)] p-1"
        >
          <button
            type="button"
            onClick={() => setStatusFilter('active')}
            aria-pressed={statusFilter === 'active'}
            className={`h-9 cursor-pointer whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
              statusFilter === 'active'
                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('archived')}
            aria-pressed={statusFilter === 'archived'}
            className={`h-9 cursor-pointer whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
              statusFilter === 'archived'
                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            Archived ({archivedCount})
          </button>
        </div>
      </section>

      {/* Search & Category Controls */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search habits..."
            aria-label="Search habits"
            className="h-10 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] pr-3.5 pl-10 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-pine)] focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as HabitCategory | 'All')
          }
          aria-label="Filter habits by category"
          className="h-10 cursor-pointer rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-pine)] focus:outline-none"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </section>

      {/* Habits Directory List */}
      {filteredHabits.length === 0 ? (
        <div className="border-t border-[var(--color-border-hairline)] py-14 text-center">
          <p className="font-display text-lg font-medium text-[var(--color-ink)]">
            {query || categoryFilter !== 'All'
              ? 'No matching habits'
              : statusFilter === 'archived'
              ? 'No archived habits'
              : 'No habits created yet'}
          </p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-[var(--color-ink-secondary)]">
            {query || categoryFilter !== 'All'
              ? 'Try clearing your search or choosing another category.'
              : statusFilter === 'archived'
              ? 'Archived habits appear here so you can restore them anytime without losing history.'
              : 'Add a simple daily check-off or a measurable goal to start building rhythm.'}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {(query || categoryFilter !== 'All') ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategoryFilter('All');
                }}
                className="h-10 cursor-pointer rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-4 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]"
              >
                Clear filters
              </button>
            ) : statusFilter === 'active' ? (
              <button
                type="button"
                onClick={onOpenNewHabit}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-pine)] px-4 text-sm font-medium text-white hover:bg-[var(--color-pine-hover)]"
              >
                <Plus className="h-4 w-4" />
                <span>Create habit</span>
              </button>
            ) : null}
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
          {filteredHabits.map((habit) => {
            const stats = getHabitStats(state, habit, thirtyDaysAgo, todayISO);
            return (
              <li
                key={habit.id}
                className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <button
                  type="button"
                  onClick={() => onSelectHabit(habit)}
                  className="min-w-0 flex-1 cursor-pointer text-left"
                >
                  <p className="text-[15px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-pine)]">
                    {habit.name}
                  </p>
                  {habit.description && (
                    <p className="mt-0.5 text-xs text-[var(--color-ink-secondary)]">
                      {habit.description}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    {habit.category} · {habit.timeOfDay} ·{' '}
                    {formatScheduleLabel(habit.scheduleDays)}
                    {habit.type === 'numeric' &&
                      ` · Goal ${habit.targetValue} ${habit.unit}`}
                  </p>
                </button>

                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <p className="font-mono-num text-sm font-medium text-[var(--color-ink)]">
                      {stats.completionRate}%
                    </p>
                    <p className="font-mono-num text-xs text-[var(--color-ink-muted)]">
                      {stats.currentStreak}d streak
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditHabit(habit)}
                      aria-label={`Edit ${habit.name}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleArchive(habit.id)}
                      aria-label={
                        habit.archived
                          ? `Restore ${habit.name}`
                          : `Archive ${habit.name}`
                      }
                      title={habit.archived ? 'Restore habit' : 'Archive habit'}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
                    >
                      {habit.archived ? (
                        <ArchiveRestore className="h-4 w-4" />
                      ) : (
                        <Archive className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRequest(habit)}
                      aria-label={`Delete ${habit.name}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-crimson-soft)] hover:text-[var(--color-crimson)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
