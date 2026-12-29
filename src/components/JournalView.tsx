import React, { useMemo, useRef, useState } from 'react';
import { Download, RotateCcw, Search, Trash2, Upload } from 'lucide-react';
import { AppState } from '../types';
import { getDaySummary } from '../utils/analytics';
import { formatFullDate } from '../utils/date';
import { exportStateAsJSON, parseImportedJSON } from '../utils/storage';

interface JournalViewProps {
  state: AppState;
  onJumpToDate: (iso: string) => void;
  onImportState: (nextState: AppState) => void;
  onRequestResetSample: () => void;
  onRequestClearAll: () => void;
  onNotify: (message: string, tone?: 'default' | 'error') => void;
}

export function JournalView({
  state,
  onJumpToDate,
  onImportState,
  onRequestResetSample,
  onRequestClearAll,
  onNotify,
}: JournalViewProps) {
  const [query, setQuery] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return Object.entries(state.logs)
      .filter(([, log]) => Boolean(log?.note?.trim()))
      .map(([iso, log]) => ({
        iso,
        note: log.note.trim(),
        summary: getDaySummary(state, iso),
        completedTasks: state.tasks.filter((t) => t.date === iso && t.completed).length,
      }))
      .filter((entry) => {
        if (!q) return true;
        return (
          entry.note.toLowerCase().includes(q) ||
          formatFullDate(entry.iso).toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (a.iso < b.iso ? 1 : -1));
  }, [state, query]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = parseImportedJSON(text);
      if (result.error || !result.state) {
        setImportError(result.error ?? 'Could not read that backup file.');
        return;
      }
      onImportState(result.state);
      onNotify('Backup imported to this browser.');
    };
    reader.onerror = () => {
      setImportError('Failed to read the selected file.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="animate-fade-slide space-y-10">
      {/* Masthead */}
      <section className="flex flex-col gap-4 border-b border-[var(--color-border-hairline)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--color-ink)]">
            Journal
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
            Your saved daily reflections paired with completion snapshots and local backup controls.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            aria-label="Search journal entries"
            className="h-10 w-full rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] pr-3.5 pl-10 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-pine)] focus:outline-none"
          />
        </div>
      </section>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Chronological Reflections */}
        <section className="lg:col-span-8">
          {entries.length === 0 ? (
            <div className="border-t border-[var(--color-border-hairline)] py-12">
              <p className="font-display text-lg font-medium text-[var(--color-ink)]">
                {query ? 'No entries match your search' : 'No reflections saved yet'}
              </p>
              <p className="mt-1.5 max-w-md text-sm text-[var(--color-ink-secondary)]">
                {query
                  ? 'Try another keyword or clear your search field.'
                  : 'Write a short daily reflection from the Today sheet and it will be archived chronologically here.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
              {entries.map((entry) => (
                <article key={entry.iso} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToDate(entry.iso)}
                      className="font-display cursor-pointer text-lg font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-pine)]"
                    >
                      {formatFullDate(entry.iso)}
                    </button>
                    <p className="font-mono-num text-xs text-[var(--color-ink-muted)]">
                      {entry.summary.scheduledCount > 0
                        ? `${entry.summary.completedCount}/${entry.summary.scheduledCount} habits (${entry.summary.percent}%)`
                        : 'No habits scheduled'}
                      {entry.completedTasks > 0
                        ? ` · ${entry.completedTasks} task${entry.completedTasks === 1 ? '' : 's'} done`
                        : ''}
                    </p>
                  </div>
                  <p className="mt-2.5 max-w-[68ch] text-[15px] leading-relaxed text-[var(--color-ink-secondary)] whitespace-pre-line">
                    {entry.note}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Browser Storage & Backup Panel */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-6">
            <h2 className="font-display text-lg font-medium text-[var(--color-ink)]">
              Local data &amp; backup
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              Everything lives privately inside this browser with no account required. Export a JSON copy anytime to keep a backup or move devices.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-b border-[var(--color-border-hairline)] py-4 text-xs">
              <div>
                <p className="text-[var(--color-ink-muted)]">Habits saved</p>
                <p className="font-mono-num mt-0.5 text-base font-medium text-[var(--color-ink)]">
                  {state.habits.length}
                </p>
              </div>
              <div>
                <p className="text-[var(--color-ink-muted)]">Days logged</p>
                <p className="font-mono-num mt-0.5 text-base font-medium text-[var(--color-ink)]">
                  {Object.keys(state.logs).length}
                </p>
              </div>
            </div>

            {importError && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-[#f2c6c6] bg-[var(--color-crimson-soft)] px-3 py-2 text-xs text-[var(--color-crimson)]"
              >
                {importError}
              </div>
            )}

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  exportStateAsJSON(state);
                  onNotify('Exported JSON backup.');
                }}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-pine)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--color-pine-hover)]"
              >
                <Download className="h-4 w-4" />
                <span>Export backup (JSON)</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-4 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-subtle)]"
              >
                <Upload className="h-4 w-4" />
                <span>Import backup</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onRequestResetSample}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border-hairline)] px-3 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Load sample</span>
                </button>
                <button
                  type="button"
                  onClick={onRequestClearAll}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border-hairline)] px-3 text-xs font-medium text-[var(--color-crimson)] transition-colors hover:bg-[var(--color-crimson-soft)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear all</span>
                </button>
              </div>
            </div>

            {state.seeded && (
              <p className="mt-4 text-xs text-[var(--color-ink-muted)]">
                Starter history is currently loaded so you can explore the charts. Use “Clear all” anytime to begin fresh.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
