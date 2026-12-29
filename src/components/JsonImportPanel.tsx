import { useState } from 'react';
import { ChevronDown, ChevronUp, Code2, Plus, Trash2 } from 'lucide-react';
import { SAMPLE_IMPORT_JSON } from '../data/caseStudies';
import { CaseStudy } from '../types';
import { parseAndValidateStudyJSON } from '../utils/importParser';

interface JsonImportPanelProps {
  onImportStudies: (studies: CaseStudy[]) => void;
}

const SCHEMA_SNIPPET = `{
  "title": "Case Study Title",
  "siteRegion": "Region, Country",
  "chronology": "Date horizon",
  "parameters": { "temperatureC": 30, "phValue": 4.2, "durationHours": 48, "matrix": "..." },
  "metrics": { "thermalEnergy": 30, "phTransformation": 80, "microbialSynergy": 90, "nutrientRetention": 85, "textualContinuity": 75 },
  "processingMethod": { "samskaraClass": "...", "summary": "...", "steps": ["..."] },
  "compounds": [{ "name": "...", "chemicalClass": "...", "databaseSource": "FooDB", "databaseId": "FDB001014", "role": "..." }],
  "gutBrainPathway": { "overview": "...", "steps": [{ "stage": "01", "label": "...", "mechanism": "..." }] },
  "charakaReference": { "locus": "...", "sectionTitle": "...", "sanskritExcerpt": "...", "keyTerms": [{ "term": "...", "gloss": "..." }], "commentary": "..." },
  "literatureReview": { "summary": "...", "evidenceStrength": "Moderate", "openQuestions": ["..."], "citations": [{ "authors": "...", "year": "2024", "title": "...", "journal": "...", "focus": "..." }] }
}`;

export function JsonImportPanel({ onImportStudies }: JsonImportPanelProps) {
  const [rawInput, setRawInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showSchema, setShowSchema] = useState(false);

  const handleImport = () => {
    setError(null);
    setSuccessMessage(null);
    const result = parseAndValidateStudyJSON(rawInput);
    if (result.error || !result.studies) {
      setError(result.error ?? 'Could not validate the pasted JSON.');
      return;
    }
    onImportStudies(result.studies);
    setSuccessMessage(
      result.studies.length === 1
        ? `Added “${result.studies[0].title}” to the archive and sidebar.`
        : `Added ${result.studies.length} case studies to the archive.`
    );
    setRawInput('');
  };

  const handleLoadSample = () => {
    setError(null);
    setSuccessMessage(null);
    setRawInput(JSON.stringify(SAMPLE_IMPORT_JSON, null, 2));
  };

  return (
    <section
      id="json-import-panel"
      className="rounded-lg border border-[#1f2b40] bg-[#111827] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-[#1f2b40] pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#e5eaf2]">
              JSON Research Study Importer
            </h2>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#9aa7bc]">
            Paste a structured JSON case study object (or array of objects) to dynamically render new entries in the sidebar, 5-pillar comparative grid, and analytical charts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleLoadSample}
            className="h-8 cursor-pointer whitespace-nowrap rounded-md border border-[#2e3d57] bg-[#162033] px-3 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
          >
            Load sample JSON
          </button>
          <button
            type="button"
            onClick={() => setShowSchema((s) => !s)}
            className="inline-flex h-8 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border border-[#1f2b40] bg-transparent px-3 text-xs font-medium text-[#9aa7bc] transition-colors hover:bg-[#162033] hover:text-[#e5eaf2]"
          >
            <span>Schema guide</span>
            {showSchema ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {showSchema && (
        <div className="mt-4 rounded-md border border-[#1f2b40] bg-[#0b1120] p-4">
          <p className="mb-2 text-xs text-[#9aa7bc]">
            Required fields: <span className="font-mono text-[#22d3ee]">title</span>,{' '}
            <span className="font-mono text-[#22d3ee]">processingMethod.summary</span>,{' '}
            <span className="font-mono text-[#22d3ee]">compounds[]</span>,{' '}
            <span className="font-mono text-[#22d3ee]">gutBrainPathway.overview</span>,{' '}
            <span className="font-mono text-[#22d3ee]">charakaReference.locus</span>,{' '}
            <span className="font-mono text-[#22d3ee]">literatureReview.summary</span>.
          </p>
          <pre className="font-mono overflow-x-auto text-[11px] leading-relaxed text-[#9aa7bc]">
            {SCHEMA_SNIPPET}
          </pre>
        </div>
      )}

      <div className="mt-4">
        <label htmlFor="study-json-textarea" className="sr-only">
          Paste structured JSON study object
        </label>
        <textarea
          id="study-json-textarea"
          value={rawInput}
          onChange={(e) => {
            setRawInput(e.target.value);
            if (error) setError(null);
            if (successMessage) setSuccessMessage(null);
          }}
          rows={9}
          spellCheck={false}
          placeholder={`Paste a structured CaseStudy JSON object here...\nClick "Load sample JSON" above to preview an example record (Andean Freeze-Thaw Chuño Leaching).`}
          className="font-mono w-full resize-y rounded-md border border-[#1f2b40] bg-[#0b1120] p-4 text-xs leading-relaxed text-[#e5eaf2] placeholder:text-[#4e5d75] focus:border-[#22d3ee] focus:outline-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mt-3 rounded-md border border-[#7f1d1d] bg-[#2a1215] px-3.5 py-2.5 text-xs text-[#fca5a5]"
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mt-3 rounded-md border border-[#065f46] bg-[#0c241d] px-3.5 py-2.5 text-xs text-[#6ee7b7]"
        >
          {successMessage}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-[#6c7a93]">
          Imported studies are saved locally in your browser so they persist across refreshes.
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!rawInput.trim()}
            onClick={() => {
              setRawInput('');
              setError(null);
              setSuccessMessage(null);
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#1f2b40] px-3 text-xs font-medium text-[#9aa7bc] transition-colors hover:bg-[#162033] hover:text-[#e5eaf2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
          <button
            type="button"
            onClick={handleImport}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0891b2] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#06b6d4]"
          >
            <Plus className="h-4 w-4" />
            <span>Validate &amp; Add Study</span>
          </button>
        </div>
      </div>
    </section>
  );
}
