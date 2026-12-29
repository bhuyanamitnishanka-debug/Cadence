import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  CATEGORIES,
  Habit,
  HabitCategory,
  HabitType,
  TimeOfDay,
  TIMES_OF_DAY,
  WEEKDAY_LABELS,
} from '../types';
import { getTodayISO } from '../utils/date';

interface HabitFormDrawerProps {
  open: boolean;
  editingHabit: Habit | null;
  onClose: () => void;
  onSave: (habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>, existingId?: string) => void;
}

export function HabitFormDrawer({
  open,
  editingHabit,
  onClose,
  onSave,
}: HabitFormDrawerProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<HabitCategory>('Focus');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('Morning');
  const [type, setType] = useState<HabitType>('boolean');
  const [targetValue, setTargetValue] = useState('30');
  const [unit, setUnit] = useState('min');
  const [stepSize, setStepSize] = useState('5');
  const [scheduleDays, setScheduleDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingHabit) {
      setName(editingHabit.name);
      setDescription(editingHabit.description ?? '');
      setCategory(editingHabit.category);
      setTimeOfDay(editingHabit.timeOfDay);
      setType(editingHabit.type);
      setTargetValue(String(editingHabit.targetValue ?? 30));
      setUnit(editingHabit.unit ?? 'min');
      setStepSize(String(editingHabit.stepSize ?? 5));
      setScheduleDays(
        editingHabit.scheduleDays.length > 0
          ? editingHabit.scheduleDays
          : [0, 1, 2, 3, 4, 5, 6]
      );
    } else {
      setName('');
      setDescription('');
      setCategory('Focus');
      setTimeOfDay('Morning');
      setType('boolean');
      setTargetValue('30');
      setUnit('min');
      setStepSize('5');
      setScheduleDays([0, 1, 2, 3, 4, 5, 6]);
    }
    setError(null);
  }, [open, editingHabit]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleDay = (dayIndex: number) => {
    setScheduleDays((prev) =>
      prev.includes(dayIndex)
        ? prev.filter((d) => d !== dayIndex)
        : [...prev, dayIndex].sort((a, b) => a - b)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter a habit name.');
      return;
    }
    if (scheduleDays.length === 0) {
      setError('Choose at least one scheduled day of the week.');
      return;
    }

    if (type === 'numeric') {
      const parsedTarget = Number(targetValue);
      const parsedStep = Number(stepSize);
      if (!Number.isFinite(parsedTarget) || parsedTarget <= 0) {
        setError('Target amount must be a positive number.');
        return;
      }
      if (!Number.isFinite(parsedStep) || parsedStep <= 0) {
        setError('Increment step must be a positive number.');
        return;
      }
      onSave(
        {
          name: trimmedName,
          description: description.trim() || undefined,
          category,
          timeOfDay,
          type,
          targetValue: parsedTarget,
          unit: unit.trim() || 'units',
          stepSize: Math.min(parsedStep, parsedTarget),
          scheduleDays,
        },
        editingHabit?.id
      );
    } else {
      onSave(
        {
          name: trimmedName,
          description: description.trim() || undefined,
          category,
          timeOfDay,
          type,
          scheduleDays,
        },
        editingHabit?.id
      );
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="habit-form-title"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[var(--color-border-hairline)] bg-[var(--color-surface)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] px-6 py-4">
          <h2
            id="habit-form-title"
            className="font-display text-xl font-medium text-[var(--color-ink)]"
          >
            {editingHabit ? 'Edit habit' : 'New habit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-[#f2c6c6] bg-[var(--color-crimson-soft)] px-3.5 py-2.5 text-sm text-[var(--color-crimson)]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="habit-name"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                Name
              </label>
              <input
                id="habit-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g., Read twenty pages"
                autoFocus
                className="mt-1.5 h-11 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="habit-description"
                className="block text-sm font-medium text-[var(--color-ink)]"
              >
                Short cue <span className="font-normal text-[var(--color-ink-muted)]">(optional)</span>
              </label>
              <input
                id="habit-description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Right after morning coffee"
                className="mt-1.5 h-11 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="habit-category"
                  className="block text-sm font-medium text-[var(--color-ink)]"
                >
                  Category
                </label>
                <select
                  id="habit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as HabitCategory)}
                  className="mt-1.5 h-11 w-full cursor-pointer rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="habit-time"
                  className="block text-sm font-medium text-[var(--color-ink)]"
                >
                  Time of day
                </label>
                <select
                  id="habit-time"
                  value={timeOfDay}
                  onChange={(e) => setTimeOfDay(e.target.value as TimeOfDay)}
                  className="mt-1.5 h-11 w-full cursor-pointer rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
                >
                  {TIMES_OF_DAY.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[var(--color-ink)]">
                Tracking style
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-lg bg-[var(--color-surface-subtle)] p-1">
                <button
                  type="button"
                  onClick={() => setType('boolean')}
                  className={`h-9 cursor-pointer whitespace-nowrap rounded-md text-sm font-medium transition-colors ${
                    type === 'boolean'
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  Check-off
                </button>
                <button
                  type="button"
                  onClick={() => setType('numeric')}
                  className={`h-9 cursor-pointer whitespace-nowrap rounded-md text-sm font-medium transition-colors ${
                    type === 'numeric'
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  Numeric target
                </button>
              </div>
            </div>

            {type === 'numeric' && (
              <div className="grid grid-cols-3 gap-3 border-t border-[var(--color-border-hairline)] pt-4">
                <div>
                  <label
                    htmlFor="habit-target"
                    className="block text-xs font-medium text-[var(--color-ink-secondary)]"
                  >
                    Target
                  </label>
                  <input
                    id="habit-target"
                    type="number"
                    min="1"
                    step="any"
                    value={targetValue}
                    onChange={(e) => setTargetValue(e.target.value)}
                    className="font-mono-num mt-1 h-10 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="habit-unit"
                    className="block text-xs font-medium text-[var(--color-ink-secondary)]"
                  >
                    Unit
                  </label>
                  <input
                    id="habit-unit"
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="min"
                    className="mt-1 h-10 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="habit-step"
                    className="block text-xs font-medium text-[var(--color-ink-secondary)]"
                  >
                    Step
                  </label>
                  <input
                    id="habit-step"
                    type="number"
                    min="1"
                    step="any"
                    value={stepSize}
                    onChange={(e) => setStepSize(e.target.value)}
                    className="font-mono-num mt-1 h-10 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-pine)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="border-t border-[var(--color-border-hairline)] pt-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[var(--color-ink)]">
                  Cadence
                </span>
                <div className="flex items-center gap-3 text-xs font-medium text-[var(--color-pine)]">
                  <button
                    type="button"
                    onClick={() => setScheduleDays([0, 1, 2, 3, 4, 5, 6])}
                    className="cursor-pointer hover:underline"
                  >
                    Daily
                  </button>
                  <button
                    type="button"
                    onClick={() => setScheduleDays([1, 2, 3, 4, 5])}
                    className="cursor-pointer hover:underline"
                  >
                    Weekdays
                  </button>
                  <button
                    type="button"
                    onClick={() => setScheduleDays([0, 6])}
                    className="cursor-pointer hover:underline"
                  >
                    Weekends
                  </button>
                </div>
              </div>
              <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                {WEEKDAY_LABELS.map((label, idx) => {
                  const selected = scheduleDays.includes(idx);
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleDay(idx)}
                      className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[var(--color-pine)] bg-[var(--color-pine)] text-white'
                          : 'border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-subtle)]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {editingHabit && (
                <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
                  Tracking since {editingHabit.createdAt} · Rest days do not break streaks.
                </p>
              )}
              {!editingHabit && (
                <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
                  Starts {getTodayISO()} · Rest days never break your streak.
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[var(--color-border-hairline)] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 cursor-pointer whitespace-nowrap rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-4 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 cursor-pointer whitespace-nowrap rounded-lg bg-[var(--color-pine)] px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-pine-hover)]"
            >
              {editingHabit ? 'Save changes' : 'Create habit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
