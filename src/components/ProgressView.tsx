import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AppState,
  CATEGORIES,
  DateRangeKey,
  Habit,
  HabitCategory,
} from '../types';
import {
  DaySummary,
  getCategoryBreakdown,
  getHabitStats,
  getHeatmapMatrix,
  getOverallConsistencyStreak,
  getRangeStartISO,
  getTrendSeries,
} from '../utils/analytics';
import {
  formatFullDate,
  formatScheduleLabel,
  getTodayISO,
} from '../utils/date';

interface ProgressViewProps {
  state: AppState;
  onJumpToDate: (iso: string) => void;
  onSelectHabit: (habit: Habit) => void;
  onOpenNewHabit: () => void;
}

const RANGE_OPTIONS: { id: DateRangeKey; label: string }[] = [
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: '90d', label: '90 days' },
  { id: 'all', label: 'All time' },
];

function getHeatColor(ratio: number, inFuture: boolean, scheduledCount: number): string {
  if (inFuture) return 'transparent';
  if (scheduledCount === 0) return '#f1f1ee';
  if (ratio <= 0) return '#efefec';
  if (ratio < 0.35) return '#d6e8e0';
  if (ratio < 0.65) return '#9bc4b3';
  if (ratio < 0.95) return '#4e8d76';
  return '#1b5e4a';
}

export function ProgressView({
  state,
  onJumpToDate,
  onSelectHabit,
  onOpenNewHabit,
}: ProgressViewProps) {
  const [range, setRange] = useState<DateRangeKey>('30d');
  const [categoryFilter, setCategoryFilter] = useState<HabitCategory | 'All'>('All');
  const [hoveredDay, setHoveredDay] = useState<
    (DaySummary & { inFuture: boolean }) | null
  >(null);

  const todayISO = getTodayISO();
  const activeHabits = useMemo(
    () => state.habits.filter((h) => !h.archived),
    [state.habits]
  );

  const availableCategories = useMemo(() => {
    const present = new Set(activeHabits.map((h) => h.category));
    return CATEGORIES.filter((c) => present.has(c));
  }, [activeHabits]);

  const effectiveFilter =
    categoryFilter !== 'All' && !availableCategories.includes(categoryFilter)
      ? 'All'
      : categoryFilter;

  const rangeStartISO = useMemo(
    () => getRangeStartISO(range, state),
    [range, state]
  );

  const trendSeries = useMemo(
    () => getTrendSeries(state, range, effectiveFilter),
    [state, range, effectiveFilter]
  );

  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(state, range),
    [state, range]
  );

  const heatmapWeeks = useMemo(
    () => getHeatmapMatrix(state, effectiveFilter, 16),
    [state, effectiveFilter]
  );

  const overallStreak = useMemo(
    () => getOverallConsistencyStreak(state, effectiveFilter),
    [state, effectiveFilter]
  );

  const periodStats = useMemo(() => {
    const scheduledDays = trendSeries.filter((p) => p.scheduledCount > 0);
    const avgRate =
      scheduledDays.length > 0
        ? Math.round(
            scheduledDays.reduce((sum, p) => sum + p.percent, 0) /
              scheduledDays.length
          )
        : 0;
    const totalCompleted = trendSeries.reduce(
      (sum, p) => sum + p.completedCount,
      0
    );
    const totalScheduled = trendSeries.reduce(
      (sum, p) => sum + p.scheduledCount,
      0
    );
    return { avgRate, totalCompleted, totalScheduled };
  }, [trendSeries]);

  const habitRows = useMemo(() => {
    return activeHabits
      .filter((h) => effectiveFilter === 'All' || h.category === effectiveFilter)
      .map((habit) => ({
        habit,
        stats: getHabitStats(state, habit, rangeStartISO, todayISO),
      }))
      .sort((a, b) => b.stats.completionRate - a.stats.completionRate);
  }, [activeHabits, effectiveFilter, state, rangeStartISO, todayISO]);

  if (activeHabits.length === 0) {
    return (
      <div className="animate-fade-slide">
        <div className="border-b border-[var(--color-border-hairline)] pb-6">
          <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium tracking-[-0.025em] text-[var(--color-ink)]">
            Progress
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
            Trends, consistency heatmaps, and streak analytics appear here as you log habits.
          </p>
        </div>
        <div className="py-16 text-center">
          <p className="font-display text-xl font-medium text-[var(--color-ink)]">
            Nothing charted yet
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--color-ink-secondary)]">
            Create your first habit to unlock completion curves, category comparisons, and your 16-week consistency grid.
          </p>
          <button
            type="button"
            onClick={onOpenNewHabit}
            className="mt-6 h-10 cursor-pointer rounded-lg bg-[var(--color-pine)] px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-pine-hover)]"
          >
            Create first habit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-slide space-y-10">
      {/* Header & Range Controls */}
      <section className="flex flex-col gap-5 border-b border-[var(--color-border-hairline)] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--color-ink)]">
            Progress
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
            Clear patterns across your routines, updated live as you check off days.
          </p>
        </div>

        {/* Interactive Date Range Segmented Control */}
        <div
          role="group"
          aria-label="Date range"
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-lg bg-[var(--color-surface-subtle)] p-1"
        >
          {RANGE_OPTIONS.map((opt) => {
            const active = range === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRange(opt.id)}
                aria-pressed={active}
                className={`h-9 cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Category Filter Bar */}
      <section
        aria-label="Category filter"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
      >
        <button
          type="button"
          onClick={() => setCategoryFilter('All')}
          aria-pressed={effectiveFilter === 'All'}
          className={`h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors ${
            effectiveFilter === 'All'
              ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-white'
              : 'border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-subtle)]'
          }`}
        >
          All categories
        </button>
        {availableCategories.map((cat) => {
          const active = effectiveFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(active ? 'All' : cat)}
              aria-pressed={active}
              className={`h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[var(--color-pine)] bg-[var(--color-pine)] text-white'
                  : 'border-[var(--color-border-hairline)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-subtle)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </section>

      {/* 4-Column Hairline KPI Row */}
      <section className="grid grid-cols-2 gap-x-8 gap-y-6 border-b border-[var(--color-border-hairline)] pb-8 lg:grid-cols-4">
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">Average completion</p>
          <p className="font-mono-num mt-1.5 text-3xl font-medium tracking-tight text-[var(--color-pine)]">
            {periodStats.avgRate}%
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
            Across scheduled days
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">Current rhythm</p>
          <p className="font-mono-num mt-1.5 text-3xl font-medium tracking-tight text-[var(--color-ink)]">
            {overallStreak.current}
            <span className="ml-1.5 font-sans text-sm font-normal text-[var(--color-ink-muted)]">
              {overallStreak.current === 1 ? 'day' : 'days'}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
            Days at 50% or higher
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">Best rhythm</p>
          <p className="font-mono-num mt-1.5 text-3xl font-medium tracking-tight text-[var(--color-ink)]">
            {overallStreak.best}
            <span className="ml-1.5 font-sans text-sm font-normal text-[var(--color-ink-muted)]">
              {overallStreak.best === 1 ? 'day' : 'days'}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
            Longest steady stretch
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">Habits completed</p>
          <p className="font-mono-num mt-1.5 text-3xl font-medium tracking-tight text-[var(--color-ink)]">
            {periodStats.totalCompleted}
            <span className="ml-1 font-sans text-sm font-normal text-[var(--color-ink-muted)]">
              /{periodStats.totalScheduled}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
            In selected window
          </p>
        </div>
      </section>

      {/* Chart 1: Completion Rate Trend AreaChart */}
      <section className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-5 sm:p-7">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
              Completion trend
            </h2>
            <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
              Daily completion rate with 7-day rolling average · Click any point to inspect that day
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--color-ink-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3.5 rounded-full bg-[var(--color-pine)]" />
              Daily %
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0 w-3.5 border-t border-dashed border-[var(--color-ink-muted)]" />
              7-day avg
            </span>
          </div>
        </div>

        <div className="mt-6 h-[270px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={trendSeries}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
              onClick={(chartState) => {
                const idx = chartState?.activeTooltipIndex;
                if (typeof idx === 'number' && trendSeries[idx]) {
                  onJumpToDate(trendSeries[idx].iso);
                }
              }}
            >
              <defs>
                <linearGradient id="cadencePineFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1b5e4a" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#1b5e4a" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e4e4e7"
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#71717a',
                  fontSize: 11,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
                minTickGap={28}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
                tick={{
                  fill: '#71717a',
                  fontSize: 11,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
              />
              <Tooltip
                cursor={{ stroke: '#1b5e4a', strokeWidth: 1, strokeDasharray: '3 3' }}
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const point = payload[0].payload as (typeof trendSeries)[number];
                  return (
                    <div className="rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-3.5 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
                      <p className="text-xs font-medium text-[var(--color-ink)]">
                        {formatFullDate(point.iso)}
                      </p>
                      <div className="mt-1.5 space-y-0.5 text-xs">
                        <p className="flex items-center justify-between gap-4">
                          <span className="text-[var(--color-ink-muted)]">Completion</span>
                          <span className="font-mono-num font-medium text-[var(--color-pine)]">
                            {point.percent}%
                          </span>
                        </p>
                        <p className="flex items-center justify-between gap-4">
                          <span className="text-[var(--color-ink-muted)]">7-day avg</span>
                          <span className="font-mono-num text-[var(--color-ink)]">
                            {point.movingAvg}%
                          </span>
                        </p>
                        <p className="flex items-center justify-between gap-4">
                          <span className="text-[var(--color-ink-muted)]">Logged</span>
                          <span className="font-mono-num text-[var(--color-ink)]">
                            {point.completedCount}/{point.scheduledCount}
                          </span>
                        </p>
                      </div>
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="percent"
                stroke="#1b5e4a"
                strokeWidth={2}
                fill="url(#cadencePineFill)"
                activeDot={{
                  r: 5,
                  fill: '#1b5e4a',
                  stroke: '#ffffff',
                  strokeWidth: 2,
                  cursor: 'pointer',
                }}
              />
              <Line
                type="monotone"
                dataKey="movingAvg"
                stroke="#71717a"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                activeDot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Chart 2 & 3 Split: 16-Week Heatmap + Category Breakdown */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* 16-Week Consistency Heatmap */}
        <section className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-5 sm:p-7 lg:col-span-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
              Consistency calendar
            </h2>
            <p className="min-h-[18px] text-xs text-[var(--color-ink-secondary)]">
              {hoveredDay && !hoveredDay.inFuture ? (
                <>
                  <span className="font-medium text-[var(--color-ink)]">
                    {formatFullDate(hoveredDay.iso)}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="font-mono-num">
                    {hoveredDay.completedCount}/{hoveredDay.scheduledCount} ({hoveredDay.percent}%)
                  </span>
                  {hoveredDay.hasNote ? ' · Note saved' : ''}
                </>
              ) : (
                'Last 16 weeks · Select a square to edit that day'
              )}
            </p>
          </div>

          <div className="no-scrollbar mt-5 overflow-x-auto pb-2">
            <div className="inline-flex flex-col gap-1.5">
              {/* Month Labels */}
              <div className="flex items-center gap-1 pl-7">
                {heatmapWeeks.map((week) => (
                  <div
                    key={week.weekStartISO}
                    className="w-[18px] shrink-0 text-[10px] font-medium text-[var(--color-ink-muted)] sm:w-[21px]"
                  >
                    {week.monthLabel}
                  </div>
                ))}
              </div>

              {/* Weekday Rows (Mon -> Sun) */}
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((dayLetter, rowIdx) => (
                <div key={`${dayLetter}-${rowIdx}`} className="flex items-center gap-1">
                  <span className="w-6 shrink-0 text-[10px] font-medium text-[var(--color-ink-muted)]">
                    {rowIdx % 2 === 0 ? dayLetter : ''}
                  </span>
                  {heatmapWeeks.map((week) => {
                    const cell = week.days[rowIdx];
                    const isTodayCell = cell.iso === todayISO;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        disabled={cell.inFuture}
                        onMouseEnter={() => setHoveredDay(cell)}
                        onFocus={() => setHoveredDay(cell)}
                        onMouseLeave={() => setHoveredDay(null)}
                        onClick={() => !cell.inFuture && onJumpToDate(cell.iso)}
                        aria-label={
                          cell.inFuture
                            ? `${formatFullDate(cell.iso)} upcoming`
                            : `${formatFullDate(cell.iso)}: ${cell.percent}% complete`
                        }
                        style={{
                          backgroundColor: getHeatColor(
                            cell.ratio,
                            cell.inFuture,
                            cell.scheduledCount
                          ),
                        }}
                        className={`h-[18px] w-[18px] shrink-0 rounded-[4px] transition-transform sm:h-[21px] sm:w-[21px] ${
                          cell.inFuture
                            ? 'cursor-default border border-dashed border-[var(--color-border-hairline)]'
                            : 'cursor-pointer hover:scale-110'
                        } ${isTodayCell ? 'ring-1 ring-[var(--color-ink)] ring-offset-1' : ''}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-ink-muted)]">
            <span>Less</span>
            <div className="flex items-center gap-1">
              {[0, 0.25, 0.5, 0.8, 1].map((r) => (
                <span
                  key={r}
                  className="h-3 w-3 rounded-[3px]"
                  style={{ backgroundColor: getHeatColor(r, false, 1) }}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </section>

        {/* Category Breakdown BarChart */}
        <section className="rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface)] p-5 sm:p-7 lg:col-span-5">
          <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
            By category
          </h2>
          <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
            Click a bar to filter all charts above
          </p>

          <div className="mt-5 h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryBreakdown}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 6, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e4e4e7"
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  ticks={[0, 50, 100]}
                  tickFormatter={(v) => `${v}%`}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#71717a',
                    fontSize: 11,
                    fontFamily: 'IBM Plex Mono, monospace',
                  }}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={84}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#18181b', fontSize: 12, fontWeight: 500 }}
                />
                <Tooltip
                  cursor={{ fill: '#f4f4f2' }}
                  content={({ active, payload }) => {
                    if (!active || !payload || !payload.length) return null;
                    const item = payload[0].payload as (typeof categoryBreakdown)[number];
                    return (
                      <div className="rounded-lg border border-[var(--color-border-hairline)] bg-[var(--color-surface)] px-3 py-2 text-xs shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
                        <p className="font-medium text-[var(--color-ink)]">
                          {item.category}
                        </p>
                        <p className="font-mono-num mt-0.5 text-[var(--color-pine)]">
                          {item.rate}% ({item.completedCount}/{item.scheduledCount})
                        </p>
                      </div>
                    );
                  }}
                />
                <Bar
                  dataKey="rate"
                  radius={[0, 4, 4, 0]}
                  barSize={18}
                  cursor="pointer"
                  onClick={(_barData, index) => {
                    const cat =
                      typeof index === 'number'
                        ? categoryBreakdown[index]?.category
                        : undefined;
                    if (cat) {
                      setCategoryFilter((prev) => (prev === cat ? 'All' : cat));
                    }
                  }}
                >
                  {categoryBreakdown.map((entry) => {
                    const isSelected =
                      effectiveFilter === 'All' || effectiveFilter === entry.category;
                    return (
                      <Cell
                        key={entry.category}
                        fill={isSelected ? '#1b5e4a' : '#d4d4d8'}
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Habit Consistency Table */}
      <section>
        <div className="flex items-baseline justify-between border-b border-[var(--color-border-hairline)] pb-3">
          <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
            Habit consistency
          </h2>
          <span className="text-xs text-[var(--color-ink-muted)]">
            Click any row for details
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-border-hairline)] text-xs font-medium text-[var(--color-ink-muted)]">
                <th className="py-3 pr-4 font-medium">Habit</th>
                <th className="px-4 py-3 text-right font-medium">Current</th>
                <th className="px-4 py-3 text-right font-medium">Best</th>
                <th className="py-3 pl-4 text-right font-medium">Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-hairline)]">
              {habitRows.map(({ habit, stats }) => (
                <tr
                  key={habit.id}
                  onClick={() => onSelectHabit(habit)}
                  className="cursor-pointer transition-colors hover:bg-[var(--color-surface-subtle)]/70"
                >
                  <td className="py-3.5 pr-4">
                    <p className="text-sm font-medium text-[var(--color-ink)]">
                      {habit.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                      {habit.category} · {formatScheduleLabel(habit.scheduleDays)}
                    </p>
                  </td>
                  <td className="font-mono-num px-4 py-3.5 text-right text-sm text-[var(--color-ink)]">
                    {stats.currentStreak}d
                  </td>
                  <td className="font-mono-num px-4 py-3.5 text-right text-sm text-[var(--color-ink-secondary)]">
                    {stats.bestStreak}d
                  </td>
                  <td className="py-3.5 pl-4">
                    <div className="flex items-center justify-end gap-3">
                      <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-[var(--color-surface-subtle)] sm:block">
                        <div
                          className="h-full rounded-full bg-[var(--color-pine)]"
                          style={{ width: `${stats.completionRate}%` }}
                        />
                      </div>
                      <span className="font-mono-num min-w-[40px] text-right text-sm font-medium text-[var(--color-ink)]">
                        {stats.completionRate}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
