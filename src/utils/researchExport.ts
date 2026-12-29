import { ResearchBriefRecord } from '../types';

export function exportResearchBriefJSON(record: ResearchBriefRecord): void {
  const payload = {
    schema: 'cadence-research-brief/v2',
    exportedAt: new Date().toISOString(),
    disclaimer:
      'Academic and historical research brief only. Not medical diagnosis, clinical guidance, or dietary prescription.',
    evidenceTierSummary: record.findings.reduce<Record<string, number>>(
      (acc, f) => {
        acc[f.tier] = (acc[f.tier] ?? 0) + 1;
        return acc;
      },
      {}
    ),
    record,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const slug = record.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const a = document.createElement('a');
  a.href = url;
  a.download = `research-brief-${slug || 'record'}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
