import { BarChart3, BookOpen, CalendarCheck2, ListChecks, Plus } from 'lucide-react';
import { NavTab } from '../types';

interface AppHeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenNewHabit: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof CalendarCheck2 }[] = [
  { id: 'today', label: 'Today', icon: CalendarCheck2 },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
  { id: 'habits', label: 'Habits', icon: ListChecks },
  { id: 'journal', label: 'Journal', icon: BookOpen },
];

export function AppHeader({
  activeTab,
  onSelectTab,
  onOpenNewHabit,
}: AppHeaderProps) {
  return (
    <>
      {/* Desktop & Mobile Top Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-16 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('today')}
            className="font-display whitespace-nowrap shrink-0 cursor-pointer text-[1.35rem] font-medium tracking-[-0.025em] text-[var(--color-ink)] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Cadence
          </button>

          {/* Zone 2: 4 concise single-line text nav links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 cursor-pointer py-1.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-[var(--color-ink)]'
                      : 'font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-[17px] left-0 h-[1.5px] bg-[var(--color-pine)] lg:-bottom-[21px]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <button
            type="button"
            onClick={onOpenNewHabit}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--color-pine)] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--color-pine-hover)] active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>New Habit</span>
          </button>
        </div>
      </header>

      {/* Mobile Fixed Bottom Tab Bar (combined sticky height ~114px, well under 15% cap on 844px+ screens) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-[var(--color-border-hairline)] bg-[var(--color-surface)]/95 backdrop-blur-md md:hidden pb-safe"
      >
        <div className="grid h-14 grid-cols-4 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--color-pine)]'
                    : 'font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
