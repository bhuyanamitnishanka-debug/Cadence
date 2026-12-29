import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { ConfirmModal } from './components/ConfirmModal';
import { HabitDetailDrawer } from './components/HabitDetailDrawer';
import { HabitFormDrawer } from './components/HabitFormDrawer';
import { HabitsView } from './components/HabitsView';
import { JournalView } from './components/JournalView';
import { ProgressView } from './components/ProgressView';
import { Toast, ToastMessage } from './components/Toast';
import { TodayView } from './components/TodayView';
import { AppState, Habit, NavTab } from './types';
import { isHabitCompleted } from './utils/analytics';
import { getTodayISO } from './utils/date';
import { createEmptyState, createStarterState } from './utils/seed';
import { loadAppState, saveAppState } from './utils/storage';

type PendingConfirm =
  | { kind: 'delete-habit'; habit: Habit }
  | { kind: 'clear-all' }
  | { kind: 'reset-sample' }
  | null;

function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<NavTab>('today');
  const [selectedDate, setSelectedDate] = useState<string>(() => getTodayISO());

  const [formOpen, setFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [detailHabitId, setDetailHabitId] = useState<string | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist every state change directly to browser localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const notify = useCallback((text: string, tone: 'default' | 'error' = 'default') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = Date.now();
    setToast({ id, text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const detailHabit = useMemo(
    () => state.habits.find((h) => h.id === detailHabitId) ?? null,
    [state.habits, detailHabitId]
  );

  // Habit CRUD handlers
  const handleOpenNewHabit = () => {
    setEditingHabit(null);
    setFormOpen(true);
  };

  const handleOpenEditHabit = (habit: Habit) => {
    setDetailHabitId(null);
    setEditingHabit(habit);
    setFormOpen(true);
  };

  const handleSaveHabit = (
    habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>,
    existingId?: string
  ) => {
    if (existingId) {
      setState((prev) => ({
        ...prev,
        habits: prev.habits.map((h) =>
          h.id === existingId ? { ...h, ...habitData } : h
        ),
      }));
      notify('Habit updated.');
    } else {
      const newHabit: Habit = {
        ...habitData,
        id: generateId('h'),
        createdAt: getTodayISO(),
        archived: false,
      };
      setState((prev) => ({
        ...prev,
        habits: [...prev.habits, newHabit],
        seeded: false,
      }));
      notify('Habit added to your sheet.');
    }
  };

  const handleToggleArchive = (habitId: string) => {
    const target = state.habits.find((h) => h.id === habitId);
    if (!target) return;
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === habitId ? { ...h, archived: !h.archived } : h
      ),
    }));
    notify(target.archived ? 'Habit restored.' : 'Habit archived.');
  };

  const handleDeleteHabitConfirmed = (habitId: string) => {
    setState((prev) => {
      const nextLogs = { ...prev.logs };
      for (const iso of Object.keys(nextLogs)) {
        if (habitId in nextLogs[iso].habitValues) {
          const nextValues = { ...nextLogs[iso].habitValues };
          delete nextValues[habitId];
          nextLogs[iso] = { ...nextLogs[iso], habitValues: nextValues };
        }
      }
      return {
        ...prev,
        habits: prev.habits.filter((h) => h.id !== habitId),
        logs: nextLogs,
      };
    });
    if (detailHabitId === habitId) {
      setDetailHabitId(null);
    }
    notify('Habit deleted.');
  };

  // Habit logging handlers
  const handleToggleBooleanHabit = (habitId: string, iso: string) => {
    setState((prev) => {
      const dayLog = prev.logs[iso] ?? { habitValues: {}, note: '' };
      const current = dayLog.habitValues[habitId] === true;
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [iso]: {
            ...dayLog,
            habitValues: {
              ...dayLog.habitValues,
              [habitId]: !current,
            },
          },
        },
      };
    });
  };

  const handleSetNumericHabit = (habit: Habit, iso: string, value: number) => {
    const clamped = Math.max(0, value);
    setState((prev) => {
      const dayLog = prev.logs[iso] ?? { habitValues: {}, note: '' };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [iso]: {
            ...dayLog,
            habitValues: {
              ...dayLog.habitValues,
              [habit.id]: clamped,
            },
          },
        },
      };
    });
  };

  const handleStepNumericHabit = (habit: Habit, iso: string, delta: number) => {
    const currentRaw = state.logs[iso]?.habitValues?.[habit.id];
    const current = typeof currentRaw === 'number' ? currentRaw : 0;
    const maxCap = (habit.targetValue ?? 1) * 3;
    const next = Math.min(maxCap, Math.max(0, Number((current + delta).toFixed(2))));
    handleSetNumericHabit(habit, iso, next);
  };

  const handleToggleDayFromDetail = (habit: Habit, iso: string) => {
    if (habit.type === 'boolean') {
      handleToggleBooleanHabit(habit.id, iso);
    } else {
      const current = state.logs[iso]?.habitValues?.[habit.id];
      const done = isHabitCompleted(habit, current);
      handleSetNumericHabit(habit, iso, done ? 0 : habit.targetValue ?? 1);
    }
  };

  // Reflection note handler
  const handleUpdateNote = (iso: string, note: string) => {
    setState((prev) => {
      const dayLog = prev.logs[iso] ?? { habitValues: {}, note: '' };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [iso]: {
            ...dayLog,
            note,
          },
        },
      };
    });
  };

  // Task handlers
  const handleAddTask = (
    date: string,
    title: string,
    priority: 'high' | 'normal'
  ) => {
    setState((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: generateId('t'),
          title,
          date,
          completed: false,
          priority,
          createdAt: Date.now(),
        },
      ],
    }));
  };

  const handleToggleTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const handleToggleTaskPriority = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId
          ? { ...t, priority: t.priority === 'high' ? 'normal' : 'high' }
          : t
      ),
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  // Navigation helper from charts / journal
  const handleJumpToDate = (iso: string) => {
    setSelectedDate(iso);
    setActiveTab('today');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmAction = () => {
    if (!pendingConfirm) return;
    if (pendingConfirm.kind === 'delete-habit') {
      handleDeleteHabitConfirmed(pendingConfirm.habit.id);
    } else if (pendingConfirm.kind === 'clear-all') {
      setState(createEmptyState());
      setDetailHabitId(null);
      notify('All data cleared.');
    } else if (pendingConfirm.kind === 'reset-sample') {
      setState(createStarterState());
      setDetailHabitId(null);
      setSelectedDate(getTodayISO());
      notify('Sample 90-day history restored.');
    }
    setPendingConfirm(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <AppHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenNewHabit={handleOpenNewHabit}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-24 sm:px-6 md:pt-10 md:pb-16 lg:px-8">
        {activeTab === 'today' && (
          <TodayView
            state={state}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onToggleBooleanHabit={handleToggleBooleanHabit}
            onStepNumericHabit={handleStepNumericHabit}
            onSetNumericHabit={handleSetNumericHabit}
            onUpdateNote={handleUpdateNote}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onToggleTaskPriority={handleToggleTaskPriority}
            onDeleteTask={handleDeleteTask}
            onOpenNewHabit={handleOpenNewHabit}
            onSelectHabit={(habit) => setDetailHabitId(habit.id)}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            state={state}
            onJumpToDate={handleJumpToDate}
            onSelectHabit={(habit) => setDetailHabitId(habit.id)}
            onOpenNewHabit={handleOpenNewHabit}
          />
        )}

        {activeTab === 'habits' && (
          <HabitsView
            state={state}
            onOpenNewHabit={handleOpenNewHabit}
            onEditHabit={handleOpenEditHabit}
            onSelectHabit={(habit) => setDetailHabitId(habit.id)}
            onToggleArchive={handleToggleArchive}
            onDeleteRequest={(habit) =>
              setPendingConfirm({ kind: 'delete-habit', habit })
            }
          />
        )}

        {activeTab === 'journal' && (
          <JournalView
            state={state}
            onJumpToDate={handleJumpToDate}
            onImportState={(nextState) => {
              setState(nextState);
              setSelectedDate(getTodayISO());
            }}
            onRequestResetSample={() =>
              setPendingConfirm({ kind: 'reset-sample' })
            }
            onRequestClearAll={() => setPendingConfirm({ kind: 'clear-all' })}
            onNotify={notify}
          />
        )}
      </main>

      <footer className="hidden border-t border-[var(--color-border-hairline)] md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-xs text-[var(--color-ink-muted)] lg:px-8">
          <span>Cadence</span>
          <span>Stored privately in your browser</span>
        </div>
      </footer>

      <HabitFormDrawer
        open={formOpen}
        editingHabit={editingHabit}
        onClose={() => {
          setFormOpen(false);
          setEditingHabit(null);
        }}
        onSave={handleSaveHabit}
      />

      <HabitDetailDrawer
        habit={detailHabit}
        state={state}
        onClose={() => setDetailHabitId(null)}
        onEdit={handleOpenEditHabit}
        onToggleArchive={handleToggleArchive}
        onDeleteRequest={(habit) =>
          setPendingConfirm({ kind: 'delete-habit', habit })
        }
        onToggleDayLog={handleToggleDayFromDetail}
      />

      <ConfirmModal
        open={pendingConfirm !== null}
        title={
          pendingConfirm?.kind === 'delete-habit'
            ? `Delete “${pendingConfirm.habit.name}”?`
            : pendingConfirm?.kind === 'clear-all'
            ? 'Clear all local data?'
            : 'Load starter sample history?'
        }
        description={
          pendingConfirm?.kind === 'delete-habit'
            ? 'This removes the habit and all of its logged history from this browser. Consider archiving instead if you want to keep past stats.'
            : pendingConfirm?.kind === 'clear-all'
            ? 'All habits, logs, tasks, and journal entries in this browser will be removed permanently. Export a JSON backup first if you want a copy.'
            : 'This replaces your current browser records with 90 days of starter habit history so you can explore every chart.'
        }
        confirmLabel={
          pendingConfirm?.kind === 'delete-habit'
            ? 'Delete habit'
            : pendingConfirm?.kind === 'clear-all'
            ? 'Clear all data'
            : 'Load sample data'
        }
        destructive={pendingConfirm?.kind !== 'reset-sample'}
        onConfirm={handleConfirmAction}
        onCancel={() => setPendingConfirm(null)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
