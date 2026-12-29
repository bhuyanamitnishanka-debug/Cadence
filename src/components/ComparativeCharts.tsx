import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CaseStudy } from '../types';

interface ComparativeChartsProps {
  studies: CaseStudy[];
  selectedId: string;
  onSelectStudy: (id: string) => void;
}

type BarMetric = 'phValue' | 'temperatureC' | 'durationHours';

const STUDY_COLORS = ['#22d3ee', '#f59e0b', '#34d399', '#a78bfa', '#fb7185', '#60a5fa'];

export function ComparativeCharts({
  studies,
  selectedId,
  onSelectStudy,
}: ComparativeChartsProps) {
  const [barMetric, setBarMetric] = useState<BarMetric>('phValue');

  const radarData = useMemo(() => {
    const axes: { key: keyof CaseStudy['metrics']; label: string }[] = [
      { key: 'thermalEnergy', label: 'Thermal' },
      { key: 'phTransformation', label: 'pH Shift' },
      { key: 'microbialSynergy', label: 'Microbial' },
      { key: 'nutrientRetention', label: 'Retention' },
      { key: 'textualContinuity', label: 'Textual' },
    ];

    return axes.map((axis) => {
      const point: Record<string, string | number> = { metric: axis.label };
      for (const s of studies) {
        point[s.id] = s.metrics[axis.key];
      }
      return point;
    });
  }, [studies]);

  const barData = useMemo(() => {
    return studies.map((s) => ({
      id: s.id,
      name: s.shortTitle,
      fullTitle: s.title,
      value: s.parameters[barMetric],
      unit:
        barMetric === 'phValue'
          ? 'pH'
          : barMetric === 'temperatureC'
          ? '°C'
          : 'h',
      label:
        barMetric === 'phValue'
          ? s.parameters.phRangeLabel
          : barMetric === 'temperatureC'
          ? s.parameters.temperatureLabel
          : s.parameters.durationLabel,
    }));
  }, [studies, barMetric]);

  const metricTitle =
    barMetric === 'phValue'
      ? 'Process pH (0–14 scale)'
      : barMetric === 'temperatureC'
      ? 'Peak / Ambient Temp (°C)'
      : 'Processing Duration (hrs)';

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      {/* Comparative Radar Profile */}
      <section className="rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-6">
        <div className="flex flex-col gap-1 border-b border-[#1f2b40] pb-3 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#e5eaf2]">
              Comparative Processing Indices
            </h3>
            <p className="mt-0.5 text-xs text-[#6c7a93]">
              Normalized 0–100 indices across archived case studies
            </p>
          </div>
        </div>

        <div className="mt-4 h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="70%">
              <PolarGrid stroke="#1f2b40" />
              <PolarAngleAxis
                dataKey="metric"
                tick={{
                  fill: '#9aa7bc',
                  fontSize: 11,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: '#6c7a93', fontSize: 10 }}
                axisLine={false}
              />
              {studies.map((s, idx) => {
                const isSelected = s.id === selectedId;
                const color = STUDY_COLORS[idx % STUDY_COLORS.length];
                return (
                  <Radar
                    key={s.id}
                    name={s.shortTitle}
                    dataKey={s.id}
                    stroke={color}
                    strokeWidth={isSelected ? 2.25 : 1.25}
                    fill={color}
                    fillOpacity={isSelected ? 0.22 : 0.05}
                  />
                );
              })}
              <Legend
                wrapperStyle={{
                  fontSize: '11px',
                  fontFamily: 'IBM Plex Sans, sans-serif',
                  color: '#9aa7bc',
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #2e3d57',
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: '#e5eaf2',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Process Parameter Bar Comparison */}
      <section className="rounded-lg border border-[#1f2b40] bg-[#111827] p-5 xl:col-span-6">
        <div className="flex flex-col gap-3 border-b border-[#1f2b40] pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#e5eaf2]">
              Physical Parameter Comparison
            </h3>
            <p className="mt-0.5 text-xs text-[#6c7a93]">{metricTitle}</p>
          </div>

          <div
            role="group"
            aria-label="Chart metric"
            className="inline-flex w-fit items-center gap-0.5 rounded-md border border-[#1f2b40] bg-[#0b1120] p-0.5"
          >
            {(
              [
                { id: 'phValue', label: 'pH' },
                { id: 'temperatureC', label: 'Temp' },
                { id: 'durationHours', label: 'Time' },
              ] as { id: BarMetric; label: string }[]
            ).map((opt) => {
              const active = barMetric === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBarMetric(opt.id)}
                  aria-pressed={active}
                  className={`h-7 cursor-pointer whitespace-nowrap rounded px-2.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#162033] text-[#22d3ee]'
                      : 'text-[#6c7a93] hover:text-[#e5eaf2]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#1f2b40"
              />
              <XAxis
                dataKey="name"
                axisLine={{ stroke: '#1f2b40' }}
                tickLine={false}
                tick={{ fill: '#9aa7bc', fontSize: 11 }}
              />
              <YAxis
                domain={barMetric === 'phValue' ? [0, 14] : ['auto', 'auto']}
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#6c7a93',
                  fontSize: 11,
                  fontFamily: 'IBM Plex Mono, monospace',
                }}
              />
              <Tooltip
                cursor={{ fill: '#162033', opacity: 0.6 }}
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const item = payload[0].payload as (typeof barData)[number];
                  return (
                    <div className="rounded-md border border-[#2e3d57] bg-[#0f172a] px-3 py-2 text-xs">
                      <p className="font-medium text-[#e5eaf2]">{item.fullTitle}</p>
                      <p className="font-mono-num mt-1 text-[#22d3ee]">
                        {item.value} {item.unit}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#9aa7bc]">{item.label}</p>
                    </div>
                  );
                }}
              />
              <Bar
                dataKey="value"
                radius={[4, 4, 0, 0]}
                barSize={40}
                cursor="pointer"
                onClick={(_data, idx) => {
                  const target =
                    typeof idx === 'number' ? barData[idx]?.id : undefined;
                  if (target) onSelectStudy(target);
                }}
              >
                {barData.map((entry) => (
                  <Cell
                    key={entry.id}
                    fill={entry.id === selectedId ? '#22d3ee' : '#334155'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
