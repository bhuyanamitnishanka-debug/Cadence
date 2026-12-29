import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Flag,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import { AppState, Habit, TimeOfDay, TIMES_OF_DAY } from '../types';
import {
  getDaySummary,
  getHabitProgressFraction,
  getHabitStats,
  getOverallConsistencyStreak,
  isHabitCompleted,
  isHabitScheduledOnDate,
} from '../utils/analytics';
import {
  addDays,
  formatEditorialHeading,
  formatWeekdayShort,
  getRelativeDayLabel,
  getTodayISO,
  getWeekStripDates,
} from '../utils/date';
import { ProgressRing } from './ProgressRing';

interface TodayViewProps {
  state: AppState;
  selectedDate: string;
  onSelectDate: (iso: string) => void;
  onToggleBooleanHabit: (habitId: string, iso: string) => void;
  onStepNumericHabit: (habit: Habit, iso: string, delta: number) => void;
  onSetNumericHabit: (habit: Habit, iso: string, value: number) => void;
  onUpdateNote: (iso: string, note: string) => void;
  onAddTask: (date: string, title: string, priority: 'high' | 'normal') => void;
  onToggleTask: (taskId: string) => void;
  onToggleTaskPriority: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onOpenNewHabit: () => void;
  onSelectHabit: (habit: Habit) => void;
}

export function TodayView({
  state,
  selectedDate,
  onSelectDate,
  onToggleBooleanHabit,
  onStepNumericHabit,
  onSetNumericHabit,
  onUpdateNote,
  onAddTask,
  onToggleTask,
  onToggleTaskPriority,
  onDeleteTask,
  onOpenNewHabit,
  onSelectHabit,
}: TodayViewProps) {
  const [taskInput, setTaskInput] = useState('');
  const [taskPriority, setTaskPriority] = useState<'high' | 'normal'>('normal');

  const todayISO = getTodayISO();
  const weekDates = useMemo(() => getWeekStripDates(selectedDate), [selectedDate]);
  const daySummary = useMemo(
    () => getDaySummary(state, selectedDate),
    [state, selectedDate]
  );
  const overallStreak = useMemo(
    () => getOverallConsistencyStreak(state),
    [state]
  );

  const scheduledHabits = useMemo(() => {
    return state.habits.filter((h) => isHabitScheduledOnDate(h, selectedDate));
  }, [state.habits, selectedDate]);

  const groupedHabits = useMemo(() => {
    const groups: { timeOfDay: TimeOfDay; items: Habit[] }[] = [];
    for (const period of TIMES_OF_DAY) {
      const items = scheduledHabits.filter((h) => h.timeOfDay === period);
      if (items.length > 0) {
        groups.push({ timeOfDay: period, items });
      }
    }
    return groups;
  }, [scheduledHabits]);

  const dayTasks = useMemo(() => {
    return state.tasks
      .filter((t) => t.date === selectedDate)
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.priority !== b.priority) return a.priority === 'high' ? -1 : 1;
        return a.createdAt - b.createdAt;
      });
  }, [state.tasks, selectedDate]);

  const completedTasksCount = dayTasks.filter((t) => t.completed).length;
  const noteValue = state.logs[selectedDate]?.note ?? '';
  const yearLabel = selectedDate.slice(0, 4);
  const isToday = selectedDate === todayISO;
  const isFuture = selectedDate > todayISO;

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = taskInput.trim();
    if (!trimmed) return;
    onAddTask(selectedDate, trimmed, taskPriority);
    setTaskInput('');
    setTaskPriority('normal');
  };

  return (
    <div className="animate-fade-slide space-y-8">
      {/* Editorial Date Masthead */}
      <section className="flex flex-col gap-6 border-b border-[var(--color-border-hairline)] pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--color-ink-muted)]">
            {getRelativeDayLabel(selectedDate, todayISO)}
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span className="font-mono-num">{yearLabel}</span>
            {!isToday && (
              <>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <button
                  type="button"
                  onClick={() => onSelectDate(todayISO)}
                  className="cursor-pointer font-medium text-[var(--color-pine)] hover:underline"
                >
                  Return to today
                </button>
              </>
            )}
          </p>
          <h1 className="font-display text-[clamp(2.15rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--color-ink)]">
            {formatEditorialHeading(selectedDate)}
          </h1>
          <p className="pt-1 text-sm text-[var(--color-ink-secondary)]">
            {daySummary.scheduledCount === 0 ? (
              'No habits scheduled for this day.'
            ) : (
              <>
                <span className="font-mono-num font-medium text-[var(--color-ink)]">
                  {daySummary.completedCount}
                </span>{' '}
                of{' '}
                <span className="font-mono-num font-medium text-[var(--color-ink)]">
                  {daySummary.scheduledCount}
                </span>{' '}
                habits completed
                <span aria-hidden="true" className="mx-2 text-[var(--color-border-strong)]">·</span>
                <span className="font-mono-num font-medium text-[var(--color-ink)]">
                  {overallStreak.current}
                </span>
                -day rhythm
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-4 self-start sm:self-end">
          <ProgressRing
            percent={daySummary.percent}
            size={84}
            strokeWidth={6}
            label={`Daily completion ${daySummary.percent} percent`}
          />
          <div className="hidden text-left sm:block">
            <p className="text-xs text-[var(--color-ink-muted)]">Tasks done</p>
            <p className="font-mono-num mt-0.5 text-lg font-medium text-[var(--color-ink)]">
              {completedTasksCount}
              <span className="text-[var(--color-ink-muted)]">/{dayTasks.length}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Horizontal Week Date Strip */}
      <section aria-label="Week selector" className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectDate(addDays(selectedDate, -7))}
          aria-label="Previous week"
          className="flex h-11 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-2">
          {weekDates.map((iso) => {
            const summary = getDaySummary(state, iso);
            const active = iso === selectedDate;
            const currentToday = iso === todayISO;
            const dayNum = Number(iso.slice(8, 10));

            return (
              <button
                key={iso}
                type="button"
                onClick={() => onSelectDate(iso)}
                aria-pressed={active}
                aria-label={`${formatWeekdayShort(iso)} ${dayNum}, ${summary.percent}% complete`}
                className={`flex min-h-[60px] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border px-1 py-2 transition-colors ${
                  active
                    ? 'border-[var(--color-pine)] bg-[var(--color-pine)] text-white'
                    : 'border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]'
                }`}
              >
                <span
                  className={`text-[11px] font-medium ${
                    active ? 'text-white/80' : 'text-[var(--color-ink-muted)]'
                  }`}
                >
                  {formatWeekdayShort(iso).slice(0, 3)}
                </span>
                <span className="font-mono-num text-sm font-medium leading-none">
                  {dayNum}
                </span>
                <div
                  className={`mt-0.5 h-1 w-6 overflow-hidden rounded-full ${
                    active ? 'bg-white/25' : 'bg-[var(--color-surface-subtle)]'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-200 ${
                      active
                        ? 'bg-white'
                        : summary.percent >= 100
                        ? 'bg-[var(--color-pine)]'
                        : summary.percent > 0
                        ? 'bg-[var(--color-pine-mid)]'
                        : 'bg-transparent'
                    }`}
                    style={{ width: `${summary.percent}%` }}
                  />
                </div>
                {currentToday && !active && (
                  <span className="sr-only">Today</span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectDate(addDays(selectedDate, 7))}
          aria-label="Next week"
          className="flex h-11 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </section>

      {/* Main 2-column Workspace */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Daily Habits Checklist */}
        <section className="lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-[var(--color-border-hairline)] pb-3">
            <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
              Daily habits
            </h2>
            {isFuture && (
              <span className="text-xs text-[var(--color-ink-muted)]">
                Upcoming date
              </span>
            )}
          </div>

          {state.habits.filter((h) => !h.archived).length === 0 ? (
            <div className="border-b border-[var(--color-border-hairline)] py-12 text-center">
              <p className="font-display text-lg font-medium text-[var(--color-ink)]">
                Your habit sheet is quiet
              </p>
              <p className="mx-auto mt-1.5 max-w-sm text-sm text-[var(--color-ink-secondary)]">
                Start with one or two small daily rituals. Check-offs and numeric goals will appear here every morning.
              </p>
              <button
                type="button"
                onClick={onOpenNewHabit}
                className="mt-5 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-pine)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--color-pine-hover)]"
              >
                <Plus className="h-4 w-4" />
                <span>Create first habit</span>
              </button>
            </div>
          ) : scheduledHabits.length === 0 ? (
            <div className="border-b border-[var(--color-border-hairline)] py-10">
              <p className="text-sm text-[var(--color-ink-secondary)]">
                No active habits are scheduled for this weekday. Rest days keep your streak intact.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-border-hairline)]">
              {groupedHabits.map(({ timeOfDay, items }) => (
                <div key={timeOfDay} className="py-5 first:pt-4">
                  <h3 className="mb-2 text-xs font-medium text-[var(--color-ink-muted)]">
                    {timeOfDay}
                  </h3>
                  <ul className="divide-y divide-[var(--color-border-hairline)]/70">
                    {items.map((habit) => {
                      const rawValue = state.logs[selectedDate]?.habitValues?.[habit.id];
                      const done = isHabitCompleted(habit, rawValue);
                      const frac = getHabitProgressFraction(habit, rawValue);
                      const numVal = typeof rawValue === 'number' ? rawValue : 0;
                      const target = habit.targetValue ?? 1;
                      const step = habit.stepSize ?? 1;
                      const stats = getHabitStats(
                        state,
                        habit,
                        addDays(todayISO, -29),
                        todayISO
                      );

                      return (
                        <li
                          key={habit.id}
                          className="group flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex min-w-0 flex-1 items-start gap-3.5">
                            {/* Check-off control */}
                            <button
                              type="button"
                              onClick={() => {
                                if (habit.type === 'boolean') {
                                  onToggleBooleanHabit(habit.id, selectedDate);
                                } else {
                                  onSetNumericHabit(
                                    habit,
                                    selectedDate,
                                    done ? 0 : target
                                  );
                                }
                              }}
                              aria-pressed={done}
                              aria-label={
                                done
                                  ? `Mark ${habit.name} incomplete`
                                  : `Mark ${habit.name} complete`
                              }
                              className={`mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                                done
                                  ? 'border-[var(--color-pine)] bg-[var(--color-pine)] text-white'
                                  : frac > 0
                                  ? 'border-[var(--color-pine-mid)] bg-[var(--color-pine-soft)] text-[var(--color-pine)]'
                                  : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-transparent hover:border-[var(--color-pine)]'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            </button>

                            <div className="min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => onSelectHabit(habit)}
                                className={`cursor-pointer text-left text-[15px] font-medium transition-colors hover:text-[var(--color-pine)] ${
                                  done
                                    ? 'text-[var(--color-ink-muted)] line-through decoration-[var(--color-border-strong)]'
                                    : 'text-[var(--color-ink)]'
                                }`}
                              >
                                {habit.name}
                              </button>
                              <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-[var(--color-ink-muted)]">
                                <span>{habit.category}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono-num">
                                  {stats.currentStreak}-day streak
                                </span>
                                {habit.type === 'numeric' && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono-num">
                                      Goal {target} {habit.unit}
                                    </span>
                                  </>
                                )}
                              </div>

                              {habit.type === 'numeric' && (
                                <div className="mt-2 h-1 w-full max-w-[200px] overflow-hidden rounded-full bg-[var(--color-surface-subtle)]">
                                  <div
                                    className="h-full rounded-full bg-[var(--color-pine)] transition-[width] duration-200"
                                    style={{ width: `${Math.round(frac * 100)}%` }}
                                  />
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Numeric stepper OR quiet status text */}
                          {habit.type === 'numeric' ? (
                            <div className="flex items-center gap-2 pl-9 sm:pl-0">
                              <button
                                type="button"
                                onClick={() =>
                                  onStepNumericHabit(habit, selectedDate, -step)
                                }
                                disabled={numVal <= 0}
                                aria-label={`Decrease ${habit.name}`}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="font-mono-num min-w-[76px] text-center text-xs font-medium text-[var(--color-ink)]">
                                {numVal} / {target} {habit.unit}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onStepNumericHabit(habit, selectedDate, step)
                                }
                                aria-label={`Increase ${habit.name}`}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <span
                              className={`pl-9 text-xs font-medium sm:pl-0 ${
                                done
                                  ? 'text-[var(--color-pine)]'
                                  : 'text-[var(--color-ink-muted)]'
                              }`}
                            >
                              {done ? 'Done' : 'Open'}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right: Priority Tasks + Daily Reflection */}
        <aside className="space-y-10 lg:col-span-5">
          {/* Priority Tasks */}
          <section>
            <div className="flex items-baseline justify-between border-b border-[var(--color-border-hairline)] pb-3">
              <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
                Focus tasks
              </h2>
              <span className="font-mono-num text-xs text-[var(--color-ink-muted)]">
                {completedTasksCount}/{dayTasks.length}
              </span>
            </div>

            <form onSubmit={handleTaskSubmit} className="mt-4 flex items-center gap-2">
              <input
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder="Add a focus task for this day..."
                aria-label="New focus task"
                className="h-11 flex-1 rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-pine)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setTaskPriority((p) => (p === 'high' ? 'normal' : 'high'))
                }
                aria-pressed={taskPriority === 'high'}
                title={
                  taskPriority === 'high'
                    ? 'High priority enabled'
                    : 'Mark as high priority'
                }
                aria-label="Toggle high priority"
                className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                  taskPriority === 'high'
                    ? 'border-[var(--color-amber-data)] bg-[var(--color-amber-soft)]/60 text-[var(--color-amber-data)]'
                    : 'border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Flag className="h-4 w-4" />
              </button>
              <button
                type="submit"
                disabled={!taskInput.trim()}
                className="h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[var(--color-ink)] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Add
              </button>
            </form>

            {dayTasks.length === 0 ? (
              <p className="mt-5 text-sm text-[var(--color-ink-muted)]">
                No tasks queued for this day. Keep it focused—one to three key outcomes work best.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--color-border-hairline)]">
                {dayTasks.map((task) => (
                  <li
                    key={task.id}
                    className="group flex items-start justify-between gap-3 py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        aria-pressed={task.completed}
                        aria-label={
                          task.completed
                            ? `Reopen ${task.title}`
                            : `Complete ${task.title}`
                        }
                        className={`mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border transition-colors ${
                          task.completed
                            ? 'border-[var(--color-pine)] bg-[var(--color-pine)] text-white'
                            : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-transparent hover:border-[var(--color-pine)]'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </button>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm leading-snug ${
                            task.completed
                              ? 'text-[var(--color-ink-muted)] line-through decoration-[var(--color-border-strong)]'
                              : 'text-[var(--color-ink)]'
                          }`}
                        >
                          {task.title}
                        </p>
                        {task.priority === 'high' && !task.completed && (
                          <p className="mt-0.5 text-xs font-medium text-[var(--color-amber-data)]">
                            Priority
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleTaskPriority(task.id)}
                        aria-label="Toggle task priority"
                        className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors ${
                          task.priority === 'high'
                            ? 'text-[var(--color-amber-data)] hover:bg-[var(--color-surface-subtle)]'
                            : 'text-[var(--color-ink-muted)] opacity-60 hover:bg-[var(--color-surface-subtle)] hover:opacity-100'
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--color-ink-muted)] opacity-60 transition-colors hover:bg-[var(--color-crimson-soft)] hover:text-[var(--color-crimson)] hover:opacity-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Daily Reflection Note */}
          <section>
            <div className="flex items-baseline justify-between border-b border-[var(--color-border-hairline)] pb-3">
              <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
                Daily reflection
              </h2>
              <span className="text-xs text-[var(--color-ink-muted)]">
                {noteValue.trim() ? 'Saved locally' : 'Optional'}
              </span>
            </div>
            <textarea
              value={noteValue}
              onChange={(e) => onUpdateNote(selectedDate, e.target.value)}
              rows={5}
              placeholder="Write a brief note about what worked today, what slowed you down, or what matters tomorrow..."
              aria-label="Daily reflection note"
              className="mt-4 w-full resize-y rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-4 text-sm leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-pine)] focus:outline-none"
            />
          </section>
        </aside>
      </div>
    </div>
  );
}
