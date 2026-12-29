import { CaseStudy } from '../types';
import { ARCHIVE_STORAGE_KEY } from '../data/caseStudies';

export function loadImportedStudies(): CaseStudy[] {
  try {
    const raw = window.localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is CaseStudy => isValidCaseStudyObject(item))
      .map((s) => ({ ...s, isUserImported: true }));
  } catch {
    return [];
  }
}

export function saveImportedStudies(studies: CaseStudy[]): void {
  try {
    window.localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(studies));
  } catch {
    // Ignore storage quota limitations
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function clampMetric(value: unknown, fallback: number): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function isValidCaseStudyObject(value: unknown): value is CaseStudy {
  if (!isRecord(value)) return false;
  return (
    typeof value.title === 'string' &&
    value.title.trim().length > 0 &&
    isRecord(value.processingMethod) &&
    Array.isArray(value.compounds) &&
    isRecord(value.gutBrainPathway) &&
    isRecord(value.charakaReference) &&
    isRecord(value.literatureReview)
  );
}

export interface ImportValidationResult {
  studies?: CaseStudy[];
  error?: string;
}

/**
 * Validates and normalizes either a single pasted CaseStudy JSON object
 * or an array of CaseStudy JSON objects.
 */
export function parseAndValidateStudyJSON(raw: string): ImportValidationResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: 'Paste a JSON study object or array of study objects first.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    return {
      error: `Invalid JSON syntax: ${err instanceof Error ? err.message : 'Unable to parse input.'}`,
    };
  }

  const items = Array.isArray(parsed) ? parsed : [parsed];
  if (items.length === 0) {
    return { error: 'The JSON array is empty. Include at least one study object.' };
  }

  const validated: CaseStudy[] = [];
  const errors: string[] = [];

  items.forEach((item, idx) => {
    const label = items.length > 1 ? `Item #${idx + 1}: ` : '';
    if (!isRecord(item)) {
      errors.push(`${label}Expected a JSON object.`);
      return;
    }

    const missing: string[] = [];
    if (typeof item.title !== 'string' || !item.title.trim()) missing.push('title');
    if (!isRecord(item.processingMethod) || typeof item.processingMethod.summary !== 'string') {
      missing.push('processingMethod.summary');
    }
    if (!Array.isArray(item.compounds) || item.compounds.length === 0) {
      missing.push('compounds[]');
    }
    if (!isRecord(item.gutBrainPathway) || typeof item.gutBrainPathway.overview !== 'string') {
      missing.push('gutBrainPathway.overview');
    }
    if (!isRecord(item.charakaReference) || typeof item.charakaReference.locus !== 'string') {
      missing.push('charakaReference.locus');
    }
    if (!isRecord(item.literatureReview) || typeof item.literatureReview.summary !== 'string') {
      missing.push('literatureReview.summary');
    }

    if (missing.length > 0) {
      errors.push(`${label}Missing required field(s): ${missing.join(', ')}`);
      return;
    }

    const pm = item.processingMethod as Record<string, unknown>;
    const gb = item.gutBrainPathway as Record<string, unknown>;
    const cr = item.charakaReference as Record<string, unknown>;
    const lr = item.literatureReview as Record<string, unknown>;
    const params = isRecord(item.parameters) ? item.parameters : {};
    const metrics = isRecord(item.metrics) ? item.metrics : {};

    const title = String(item.title).trim();
    const idBase =
      typeof item.id === 'string' && item.id.trim()
        ? item.id.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-')
        : title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    const safeTemp =
      typeof params.temperatureC === 'number' && Number.isFinite(params.temperatureC)
        ? params.temperatureC
        : 25;
    const safePh =
      typeof params.phValue === 'number' && Number.isFinite(params.phValue)
        ? Math.max(0, Math.min(14, params.phValue))
        : 6.5;
    const safeHours =
      typeof params.durationHours === 'number' && Number.isFinite(params.durationHours)
        ? Math.max(0, params.durationHours)
        : 24;

    const normalized: CaseStudy = {
      id: `${idBase || 'study'}-${Date.now().toString(36).slice(-4)}${idx}`,
      title,
      shortTitle:
        typeof item.shortTitle === 'string' && item.shortTitle.trim()
          ? item.shortTitle.trim()
          : title.split(' ').slice(0, 2).join(' '),
      siteRegion:
        typeof item.siteRegion === 'string' && item.siteRegion.trim()
          ? item.siteRegion.trim()
          : 'Researcher-supplied site',
      coordinates:
        typeof item.coordinates === 'string' && item.coordinates.trim()
          ? item.coordinates.trim()
          : 'Unspecified',
      chronology:
        typeof item.chronology === 'string' && item.chronology.trim()
          ? item.chronology.trim()
          : 'Custom horizon',
      evidenceType:
        typeof item.evidenceType === 'string' && item.evidenceType.trim()
          ? item.evidenceType.trim()
          : 'User Imported',
      isUserImported: true,
      parameters: {
        temperatureC: safeTemp,
        temperatureLabel:
          typeof params.temperatureLabel === 'string' && params.temperatureLabel.trim()
            ? params.temperatureLabel
            : `${safeTemp} °C`,
        phValue: safePh,
        phRangeLabel:
          typeof params.phRangeLabel === 'string' && params.phRangeLabel.trim()
            ? params.phRangeLabel
            : `pH ${safePh}`,
        durationHours: safeHours,
        durationLabel:
          typeof params.durationLabel === 'string' && params.durationLabel.trim()
            ? params.durationLabel
            : `${safeHours} h`,
        matrix:
          typeof params.matrix === 'string' && params.matrix.trim()
            ? params.matrix
            : 'Custom food matrix',
      },
      metrics: {
        thermalEnergy: clampMetric(metrics.thermalEnergy, 50),
        phTransformation: clampMetric(metrics.phTransformation, 50),
        microbialSynergy: clampMetric(metrics.microbialSynergy, 50),
        nutrientRetention: clampMetric(metrics.nutrientRetention, 70),
        textualContinuity: clampMetric(metrics.textualContinuity, 60),
      },
      processingMethod: {
        samskaraClass:
          typeof pm.samskaraClass === 'string' && pm.samskaraClass.trim()
            ? pm.samskaraClass
            : 'Custom Saṃskāra classification',
        summary: String(pm.summary),
        steps: Array.isArray(pm.steps)
          ? pm.steps.filter((s): s is string => typeof s === 'string')
          : [],
      },
      compounds: (item.compounds as unknown[])
        .filter(isRecord)
        .map((c) => ({
          name: typeof c.name === 'string' ? c.name : 'Unnamed compound',
          chemicalClass:
            typeof c.chemicalClass === 'string' ? c.chemicalClass : 'Bioactive compound',
          databaseSource:
            c.databaseSource === 'IMPPAT' || c.databaseSource === 'FooDB / IMPPAT'
              ? c.databaseSource
              : 'FooDB',
          databaseId: typeof c.databaseId === 'string' ? c.databaseId : 'N/A',
          role: typeof c.role === 'string' ? c.role : 'Documented compound entry.',
          abundanceNote:
            typeof c.abundanceNote === 'string' ? c.abundanceNote : undefined,
        })),
      gutBrainPathway: {
        overview: String(gb.overview),
        steps: Array.isArray(gb.steps)
          ? gb.steps.filter(isRecord).map((st, sIdx) => ({
              stage: typeof st.stage === 'string' ? st.stage : `0${sIdx + 1}`,
              label: typeof st.label === 'string' ? st.label : 'Stage',
              mechanism: typeof st.mechanism === 'string' ? st.mechanism : '',
            }))
          : [],
        modelCaveat:
          typeof gb.modelCaveat === 'string'
            ? gb.modelCaveat
            : 'Imported theoretical pathway model; verify primary experimental citations.',
      },
      charakaReference: {
        locus: String(cr.locus),
        sectionTitle:
          typeof cr.sectionTitle === 'string'
            ? cr.sectionTitle
            : 'Charaka Saṃhitā Reference',
        sanskritExcerpt:
          typeof cr.sanskritExcerpt === 'string' ? cr.sanskritExcerpt : '',
        keyTerms: Array.isArray(cr.keyTerms)
          ? cr.keyTerms.filter(isRecord).map((kt) => ({
              term: typeof kt.term === 'string' ? kt.term : '',
              gloss: typeof kt.gloss === 'string' ? kt.gloss : '',
            }))
          : [],
        commentary: typeof cr.commentary === 'string' ? cr.commentary : '',
      },
      literatureReview: {
        summary: String(lr.summary),
        evidenceStrength:
          lr.evidenceStrength === 'High' || lr.evidenceStrength === 'Moderate'
            ? lr.evidenceStrength
            : 'Exploratory',
        openQuestions: Array.isArray(lr.openQuestions)
          ? lr.openQuestions.filter((q): q is string => typeof q === 'string')
          : [],
        citations: Array.isArray(lr.citations)
          ? lr.citations.filter(isRecord).map((cit) => ({
              authors: typeof cit.authors === 'string' ? cit.authors : 'Unknown',
              year: typeof cit.year === 'string' || typeof cit.year === 'number' ? String(cit.year) : 'n.d.',
              title: typeof cit.title === 'string' ? cit.title : 'Untitled reference',
              journal: typeof cit.journal === 'string' ? cit.journal : '',
              focus: typeof cit.focus === 'string' ? cit.focus : '',
            }))
          : [],
      },
    };

    validated.push(normalized);
  });

  if (errors.length > 0) {
    return { error: errors.join(' | ') };
  }

  return { studies: validated };
}

export function exportArchiveJSON(studies: CaseStudy[]): void {
  const clean = studies.map(({ isUserImported: _flag, ...rest }) => rest);
  const blob = new Blob([JSON.stringify(clean, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `paleo-ayurveda-archive-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
