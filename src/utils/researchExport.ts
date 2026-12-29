import { ResearchBriefRecord } from '../types';

export const EXPEDITION_NOTES_STORAGE_KEY = 'paleo_ayurveda_expedition_notes_v1';

export function loadExpeditionNotes(): ResearchBriefRecord[] {
  try {
    const raw = window.localStorage.getItem(EXPEDITION_NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ResearchBriefRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveExpeditionNotes(notes: ResearchBriefRecord[]): void {
  try {
    window.localStorage.setItem(EXPEDITION_NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Ignore storage quota limitations
  }
}

function makeSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
}

export function exportResearchBriefJSON(record: ResearchBriefRecord): void {
  const payload = {
    schema: 'cadence-research-brief/v2.1',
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
  const a = document.createElement('a');
  a.href = url;
  a.download = `research-brief-${makeSlug(record.title) || 'record'}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportResearchBriefMarkdown(record: ResearchBriefRecord): void {
  const lines: string[] = [
    `# ${record.title}`,
    '',
    `- **Era / Context:** ${record.era}`,
    `- **Category:** ${record.category}`,
    `- **Source Mode:** ${record.mode === 'ai-synthesis' ? 'AI-assisted synthesis (verify primary sources)' : 'Offline archive dossier'}`,
    `- **Generated:** ${record.generatedAt}`,
    `- **Query:** ${record.query}`,
    '',
    '> **Research Scope Notice:** Compiled strictly for historical, archaeological, ethnobotanical, and biochemical literature exploration. Not medical advice or clinical diagnosis.',
    '',
    '## Three-Dimension Synthesis',
    '',
    `### History & Behavior`,
    record.summary.historyAndBehavior,
    '',
    `### Biology & Zoology`,
    record.summary.biologyAndZoology,
    '',
    `### Chemistry & Gastronomy`,
    record.summary.chemistryAndGastronomy,
    '',
    '## Evidence Verification Breakdown',
    '',
    ...record.findings.map(
      (f) => `- **[${f.tier.toUpperCase()}] (${f.domain}):** ${f.claim}  \n  *Note:* ${f.rationale}`
    ),
    '',
    '## Citations & Database Identifiers',
    '',
    ...(record.citations.length > 0
      ? record.citations.map(
          (c) =>
            `- [${c.title}](${c.url}) — ${c.source}${c.identifier ? ` (\`${c.identifier}\`)` : ''}${c.year ? `, ${c.year}` : ''} [${c.tier}]`
        )
      : ['- No direct citations attached; consult Google Scholar, PubMed, NDLI, or Internet Archive.']),
    '',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `research-report-${makeSlug(record.title) || 'record'}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
