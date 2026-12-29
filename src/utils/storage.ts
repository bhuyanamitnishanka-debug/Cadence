import { AppState, CURRENT_VERSION, STORAGE_KEY } from '../types';
import { createStarterState } from './seed';

export function isValidAppState(value: unknown): value is AppState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<AppState>;
  return (
    Array.isArray(candidate.habits) &&
    typeof candidate.logs === 'object' &&
    candidate.logs !== null &&
    Array.isArray(candidate.tasks)
  );
}

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createStarterState();
      saveAppState(initial);
      return initial;
    }
    const parsed: unknown = JSON.parse(raw);
    if (isValidAppState(parsed)) {
      return {
        version: CURRENT_VERSION,
        habits: parsed.habits,
        logs: parsed.logs,
        tasks: parsed.tasks,
        seeded: Boolean(parsed.seeded),
      };
    }
  } catch {
    // Fall back to starter state if storage is unreadable or corrupted
  }
  const fallback = createStarterState();
  saveAppState(fallback);
  return fallback;
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors silently in restricted contexts
  }
}

export function exportStateAsJSON(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `cadence-backup-${stamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function parseImportedJSON(raw: string): { state?: AppState; error?: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: 'That file is not valid JSON. Please choose a Cadence backup file.' };
  }

  if (!isValidAppState(parsed)) {
    return {
      error: 'Backup structure is missing habits, logs, or tasks. Please export a fresh copy and try again.',
    };
  }

  return {
    state: {
      version: CURRENT_VERSION,
      habits: parsed.habits,
      logs: parsed.logs,
      tasks: parsed.tasks,
      seeded: false,
    },
  };
}
