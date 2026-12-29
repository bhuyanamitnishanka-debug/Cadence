export interface CompoundEntry {
  name: string;
  chemicalClass: string;
  databaseSource: 'FooDB' | 'IMPPAT' | 'FooDB / IMPPAT';
  databaseId: string;
  role: string;
  abundanceNote?: string;
}

export interface PathwayStep {
  stage: string;
  label: string;
  mechanism: string;
}

export interface CharakaReference {
  locus: string;
  sectionTitle: string;
  sanskritExcerpt: string;
  keyTerms: { term: string; gloss: string }[];
  commentary: string;
}

export interface LiteratureCitation {
  authors: string;
  year: string;
  title: string;
  journal: string;
  focus: string;
}

export interface ComparativeMetrics {
  /** Normalized 0–100 research index values for cross-study radar visualization */
  thermalEnergy: number;
  phTransformation: number;
  microbialSynergy: number;
  nutrientRetention: number;
  textualContinuity: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  shortTitle: string;
  siteRegion: string;
  coordinates: string;
  chronology: string;
  evidenceType: string;
  isUserImported?: boolean;
  parameters: {
    temperatureC: number;
    temperatureLabel: string;
    phValue: number;
    phRangeLabel: string;
    durationHours: number;
    durationLabel: string;
    matrix: string;
  };
  metrics: ComparativeMetrics;
  /** Pillar 1: Processing Method (Samskara) */
  processingMethod: {
    samskaraClass: string;
    summary: string;
    steps: string[];
  };
  /** Pillar 2: Phytochemical & Nutrient Compounds */
  compounds: CompoundEntry[];
  /** Pillar 3: Gut-Brain Biochemical Pathway */
  gutBrainPathway: {
    overview: string;
    steps: PathwayStep[];
    modelCaveat: string;
  };
  /** Pillar 4: Charaka Samhita Reference */
  charakaReference: CharakaReference;
  /** Pillar 5: Literature Review Summary */
  literatureReview: {
    summary: string;
    evidenceStrength: 'High' | 'Moderate' | 'Exploratory';
    openQuestions: string[];
    citations: LiteratureCitation[];
  };
}

export type EvidenceTier =
  | 'established'
  | 'preliminary'
  | 'hypothetical'
  | 'unverified';

export interface VerifiedFinding {
  id: string;
  claim: string;
  tier: EvidenceTier;
  domain: 'Archaeology' | 'Biology & Zoology' | 'Biochemistry' | 'Textual Parallel' | 'Gut-Brain Model';
  rationale: string;
}

export interface CitationSource {
  id: string;
  title: string;
  authors?: string;
  year?: string;
  source: string;
  identifier?: string;
  url: string;
  tier: EvidenceTier;
}

export interface ResearchBriefRecord {
  id: string;
  query: string;
  language: 'en' | 'hi';
  generatedAt: string;
  mode: 'offline-archive' | 'ai-synthesis';
  title: string;
  era: string;
  category: string;
  summary: {
    historyAndBehavior: string;
    biologyAndZoology: string;
    chemistryAndGastronomy: string;
  };
  findings: VerifiedFinding[];
  citations: CitationSource[];
  linkedStudyPayload: Omit<CaseStudy, 'id' | 'isUserImported'>;
}

