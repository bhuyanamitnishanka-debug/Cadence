import { useEffect, useMemo, useState } from 'react';
import { Download, FileJson2, Menu } from 'lucide-react';
import { ArchiveSidebar } from './components/ArchiveSidebar';
import { ComparativeCharts } from './components/ComparativeCharts';
import { CompareAllTable } from './components/CompareAllTable';
import { FivePillarGrid } from './components/FivePillarGrid';
import { JsonImportPanel } from './components/JsonImportPanel';
import { CANONICAL_CASE_STUDIES } from './data/caseStudies';
import { CaseStudy } from './types';
import {
  exportArchiveJSON,
  loadImportedStudies,
  saveImportedStudies,
} from './utils/importParser';

export function App() {
  const [importedStudies, setImportedStudies] = useState<CaseStudy[]>(() =>
    loadImportedStudies()
  );
  const [selectedId, setSelectedId] = useState<string>(CANONICAL_CASE_STUDIES[0].id);
  const [viewMode, setViewMode] = useState<'single' | 'compare'>('single');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    saveImportedStudies(importedStudies);
  }, [importedStudies]);

  const allStudies = useMemo(
    () => [...CANONICAL_CASE_STUDIES, ...importedStudies],
    [importedStudies]
  );

  const filteredStudies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allStudies;
    return allStudies.filter((s) => {
      const compoundMatch = s.compounds.some(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.databaseId.toLowerCase().includes(q) ||
          c.chemicalClass.toLowerCase().includes(q)
      );
      return (
        s.title.toLowerCase().includes(q) ||
        s.siteRegion.toLowerCase().includes(q) ||
        s.chronology.toLowerCase().includes(q) ||
        s.processingMethod.samskaraClass.toLowerCase().includes(q) ||
        s.charakaReference.locus.toLowerCase().includes(q) ||
        compoundMatch
      );
    });
  }, [allStudies, searchQuery]);

  const activeStudy = useMemo(
    () =>
      allStudies.find((s) => s.id === selectedId) ?? CANONICAL_CASE_STUDIES[0],
    [allStudies, selectedId]
  );

  const handleImportStudies = (newStudies: CaseStudy[]) => {
    setImportedStudies((prev) => [...prev, ...newStudies]);
    if (newStudies.length > 0) {
      setSelectedId(newStudies[0].id);
      setViewMode('single');
    }
  };

  const handleDeleteImported = (id: string) => {
    setImportedStudies((prev) => prev.filter((s) => s.id !== id));
    if (selectedId === id) {
      setSelectedId(CANONICAL_CASE_STUDIES[0].id);
    }
  };

  const scrollToImport = () => {
    const el = document.getElementById('json-import-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const ta = document.getElementById('study-json-textarea');
      if (ta instanceof HTMLTextAreaElement) {
        window.setTimeout(() => ta.focus(), 350);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-[#e5eaf2]">
      {/* Clean Single-Row Academic Header */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#1f2b40] bg-[#0b1120]/95 backdrop-blur-md">
        <div className="flex h-full items-center justify-between gap-4 px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open case study archive"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#1f2b40] bg-[#111827] text-[#9aa7bc] hover:text-[#e5eaf2] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="truncate whitespace-nowrap text-sm font-semibold tracking-tight text-[#e5eaf2] sm:text-base">
              Paleo-Ayurveda Bio-Gastronomy Explorer
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => exportArchiveJSON(allStudies)}
              className="hidden h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#1f2b40] bg-[#111827] px-3 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#2e3d57] hover:text-[#e5eaf2] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Archive</span>
            </button>
            <button
              type="button"
              onClick={scrollToImport}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0891b2] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#06b6d4]"
            >
              <FileJson2 className="h-3.5 w-3.5" />
              <span>Import JSON</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Console: Fixed Left Sidebar + Single-Page Archive Stage */}
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <ArchiveSidebar
          studies={filteredStudies}
          selectedId={activeStudy.id}
          viewMode={viewMode}
          searchQuery={searchQuery}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onSearchChange={setSearchQuery}
          onSelectStudy={(id) => {
            setSelectedId(id);
            setViewMode('single');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onDeleteImported={handleDeleteImported}
          onChangeViewMode={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onJumpToImport={scrollToImport}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="animate-fade-in mx-auto max-w-[1200px] space-y-8">
            {viewMode === 'single' ? (
              <>
                {/* Study Masthead & Quantitative Telemetry Strip */}
                <section className="space-y-5 border-b border-[#1f2b40] pb-6">
                  <div>
                    <p className="text-xs text-[#9aa7bc]">
                      <span className="font-mono-num text-[#22d3ee]">
                        {activeStudy.coordinates}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#6c7a93]">·</span>
                      <span>{activeStudy.siteRegion}</span>
                      <span aria-hidden="true" className="mx-2 text-[#6c7a93]">·</span>
                      <span>{activeStudy.chronology}</span>
                      {activeStudy.isUserImported && (
                        <>
                          <span aria-hidden="true" className="mx-2 text-[#6c7a93]">·</span>
                          <span className="font-medium text-[#f59e0b]">
                            User-imported study
                          </span>
                        </>
                      )}
                    </p>
                    <h1 className="mt-2 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-0.02em] text-[#e5eaf2]">
                      {activeStudy.title}
                    </h1>
                  </div>

                  {/* 4-Column Hairline Telemetry Metrics */}
                  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#1f2b40] bg-[#1f2b40] sm:grid-cols-4">
                    <div className="bg-[#111827] px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#6c7a93] uppercase">
                        Thermal regime
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-[#e5eaf2]">
                        {activeStudy.parameters.temperatureC}
                        <span className="ml-1 text-xs font-normal text-[#6c7a93]">°C</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#9aa7bc]">
                        {activeStudy.parameters.temperatureLabel}
                      </p>
                    </div>
                    <div className="bg-[#111827] px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#6c7a93] uppercase">
                        Process pH
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-[#22d3ee]">
                        {activeStudy.parameters.phValue.toFixed(1)}
                        <span className="ml-1 text-xs font-normal text-[#6c7a93]">pH</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#9aa7bc]">
                        {activeStudy.parameters.phRangeLabel}
                      </p>
                    </div>
                    <div className="bg-[#111827] px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#6c7a93] uppercase">
                        Duration
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-[#e5eaf2]">
                        {activeStudy.parameters.durationHours}
                        <span className="ml-1 text-xs font-normal text-[#6c7a93]">hrs</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#9aa7bc]">
                        {activeStudy.parameters.durationLabel}
                      </p>
                    </div>
                    <div className="bg-[#111827] px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#6c7a93] uppercase">
                        Indexed compounds
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-[#e5eaf2]">
                        {activeStudy.compounds.length}
                        <span className="ml-1 text-xs font-normal text-[#6c7a93]">IDs</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#9aa7bc]">
                        FooDB / IMPPAT entries
                      </p>
                    </div>
                  </div>
                </section>

                {/* 5-Pillar Comparative Grid */}
                <section aria-label="Five-pillar research breakdown" className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-sm font-semibold tracking-wide text-[#9aa7bc] uppercase">
                      Five-Pillar Comparative Grid
                    </h2>
                    <span className="text-xs text-[#6c7a93]">
                      Evidence: {activeStudy.literatureReview.evidenceStrength}
                    </span>
                  </div>
                  <FivePillarGrid study={activeStudy} />
                </section>
              </>
            ) : (
              <>
                <section className="border-b border-[#1f2b40] pb-5">
                  <p className="font-mono-num text-xs text-[#22d3ee]">
                    {allStudies.length} archived records
                  </p>
                  <h1 className="mt-1.5 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-[#e5eaf2]">
                    Comparative Archive Matrix
                  </h1>
                  <p className="mt-1 max-w-2xl text-sm text-[#9aa7bc]">
                    Side-by-side alignment of archaeological processing methods, FooDB/IMPPAT compounds, theoretical gut-brain signaling pathways, Charaka Saṃhitā citations, and primary literature reviews.
                  </p>
                </section>
                <CompareAllTable
                  studies={allStudies}
                  onOpenStudy={(id) => {
                    setSelectedId(id);
                    setViewMode('single');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </>
            )}

            {/* Scientific Data Visualizations */}
            <section aria-label="Comparative data visualizations" className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-sm font-semibold tracking-wide text-[#9aa7bc] uppercase">
                  Comparative Bio-Gastronomy Analytics
                </h2>
                <span className="text-xs text-[#6c7a93]">
                  Select any bar to focus study
                </span>
              </div>
              <ComparativeCharts
                studies={allStudies}
                selectedId={activeStudy.id}
                onSelectStudy={(id) => {
                  setSelectedId(id);
                  if (viewMode === 'compare') setViewMode('single');
                }}
              />
            </section>

            {/* Researcher JSON Import Panel */}
            <JsonImportPanel onImportStudies={handleImportStudies} />

            {/* Quiet Academic Footer */}
            <footer className="border-t border-[#1f2b40] pt-5 pb-4 text-xs text-[#6c7a93] flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <span>Paleo-Ayurveda Bio-Gastronomy Explorer</span>
              <span>
                For academic &amp; historical literature research only · Not a medical diagnosis or clinical tool
              </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
