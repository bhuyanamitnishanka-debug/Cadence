import { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpenCheck,
  Compass,
  Database,
  Download,
  FileJson2,
  Film,
  Layers,
  Menu,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ArchiveSidebar } from './components/ArchiveSidebar';
import { ClaudeResearchSearch } from './components/ClaudeResearchSearch';
import { ChatGPTResearchSearch } from './components/ChatGPTResearchSearch';
import { CadenceCinematicIntro } from './components/CadenceCinematicIntro';
import { ComparativeCharts } from './components/ComparativeCharts';
import { CompareAllTable } from './components/CompareAllTable';
import { CopilotResearchSearch } from './components/CopilotResearchSearch';
import { DocumentaryPlayer } from './components/DocumentaryPlayer';
import { FivePillarGrid } from './components/FivePillarGrid';
import { JsonImportPanel } from './components/JsonImportPanel';
import { MigrationHeaderBanner } from './components/MigrationHeaderBanner';
import { PaleoSearchEngine } from './components/PaleoSearchEngine';
import { CANONICAL_CASE_STUDIES } from './data/caseStudies';
import { CaseStudy } from './types';
import {
  exportArchiveJSON,
  loadImportedStudies,
  saveImportedStudies,
} from './utils/importParser';

type ActiveHub =
  | 'search-explorer'
  | 'five-pillar'
  | 'cross-matrix'
  | 'charts'
  | 'json-studio'
  | 'copilot-research'
  | 'claude-research'
  | 'chatgpt-research'
  | 'cinematic-intro'
  | 'documentary';

const NAV_TABS: { id: ActiveHub; label: string; icon: typeof Compass }[] = [
  { id: 'search-explorer', label: 'Adimanav AI Search', icon: Compass },
  { id: 'five-pillar', label: '5-Pillar Deep Analysis', icon: Layers },
  { id: 'cross-matrix', label: 'Cross-Study Matrix', icon: Database },
  { id: 'charts', label: 'Biochemical Charts', icon: BarChart3 },
  { id: 'json-studio', label: 'JSON Schema Studio', icon: FileJson2 },
  { id: 'copilot-research', label: 'Copilot Research Search', icon: Sparkles },
  { id: 'claude-research', label: 'Claude Research Search', icon: BookOpenCheck },
  { id: 'chatgpt-research', label: 'ChatGPT Research Search', icon: Sparkles },
  { id: 'cinematic-intro', label: 'Cadence Cinematic Intro', icon: Film },
  { id: 'documentary', label: 'Documentary', icon: Film },
];

export function App() {
  const [importedStudies, setImportedStudies] = useState<CaseStudy[]>(() =>
    loadImportedStudies()
  );
  const [selectedId, setSelectedId] = useState<string>(CANONICAL_CASE_STUDIES[0].id);
  const [activeHub, setActiveHub] = useState<ActiveHub>('search-explorer');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [corridorTrigger, setCorridorTrigger] = useState<{
    term: string;
    nonce: number;
  } | null>(null);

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
      setActiveHub('five-pillar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDeleteImported = (id: string) => {
    setImportedStudies((prev) => prev.filter((s) => s.id !== id));
    if (selectedId === id) {
      setSelectedId(CANONICAL_CASE_STUDIES[0].id);
    }
  };

  const handleSelectCorridorNode = (topicKeyword: string) => {
    setCorridorTrigger({ term: topicKeyword, nonce: Date.now() });
    setActiveHub('search-explorer');
    window.setTimeout(() => {
      document
        .getElementById('paleo-search-anchor')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const jumpToJsonStudio = () => {
    setActiveHub('json-studio');
    setMobileSidebarOpen(false);
    window.setTimeout(() => {
      document
        .getElementById('json-import-panel')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const ta = document.getElementById('study-json-textarea');
      if (ta instanceof HTMLTextAreaElement) {
        ta.focus();
      }
    }, 80);
  };

  return (
    <div className="min-h-screen text-[#f5f1e8]">
      {/* Top Expedition Command Bar */}
      <header className="expedition-header sticky top-0 z-30 border-b">
        <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open case study archive"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#8a6c4b]/40 bg-[#0d241b] text-amber-300 hover:border-amber-400 lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <span className="hidden font-mono-num text-[10px] font-medium tracking-widest text-emerald-400 uppercase sm:block">
                Bio-Gastronomy &amp; Hominin Intelligence Platform
              </span>
              <span className="block truncate text-sm font-bold tracking-tight text-[#f5f1e8] sm:text-base">
                PALEO-AYURVEDA RESEARCH WORKSTATION
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <span className="font-mono-num hidden rounded-md border border-emerald-500/35 bg-emerald-950/75 px-3 py-1.5 text-xs text-emerald-300 md:inline-block">
              Archive Records: {allStudies.length}
            </span>
            <button
              type="button"
              onClick={() => exportArchiveJSON(allStudies)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-gradient-to-br from-amber-600 to-amber-700 px-3.5 text-xs font-semibold text-amber-50 transition-colors hover:from-amber-500 hover:to-amber-600"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Export Full Archive</span>
              <span className="sm:hidden">Export</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Console: Left Archive Sidebar + Multi-Hub Research Workspace */}
      <div className="flex min-h-[calc(100vh-4rem)]">
        <ArchiveSidebar
          studies={filteredStudies}
          selectedId={activeStudy.id}
          viewMode={activeHub === 'cross-matrix' ? 'compare' : 'single'}
          searchQuery={searchQuery}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onSearchChange={setSearchQuery}
          onSelectStudy={(id) => {
            setSelectedId(id);
            setActiveHub('five-pillar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onDeleteImported={handleDeleteImported}
          onChangeViewMode={(mode) => {
            setActiveHub(mode === 'compare' ? 'cross-matrix' : 'five-pillar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onJumpToImport={jumpToJsonStudio}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <div className="animate-fade-in mx-auto max-w-[1240px] space-y-5">
            {/* Evolutionary Corridor Header Banner */}
            <MigrationHeaderBanner onSelectCorridorNode={handleSelectCorridorNode} />

            {/* Multi-Hub Navigation Bar */}
            <div
              role="tablist"
              aria-label="Research workstation hubs"
              className="expedition-panel flex flex-wrap gap-1.5 rounded-xl p-2"
            >
              {NAV_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeHub === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveHub(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-amber-50'
                        : 'text-[#d6cfc2] hover:bg-emerald-950/60 hover:text-amber-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Hub 1: Adimanav AI Search Engine */}
            {activeHub === 'search-explorer' && (
              <div id="paleo-search-anchor" role="tabpanel">
                <PaleoSearchEngine
                  externalKeyword={corridorTrigger}
                  onImportNewStudy={(newStudy) => handleImportStudies([newStudy])}
                />
              </div>
            )}

            {/* Hub 2: 5-Pillar Deep Analysis */}
            {activeHub === 'five-pillar' && (
              <div role="tabpanel" className="space-y-6">
                <section className="space-y-5 border-b border-[#8a6c4b]/30 pb-6">
                  <div>
                    <p className="text-xs text-[#d6cfc2]">
                      <span className="font-mono-num text-amber-300">
                        {activeStudy.coordinates}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
                      <span>{activeStudy.siteRegion}</span>
                      <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
                      <span>{activeStudy.chronology}</span>
                      {activeStudy.isUserImported && (
                        <>
                          <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
                          <span className="font-medium text-emerald-300">
                            Added study
                          </span>
                        </>
                      )}
                    </p>
                    <h2 className="mt-2 text-[clamp(1.5rem,2.8vw,2.15rem)] font-semibold leading-tight tracking-[-0.02em] text-[#f5f1e8]">
                      {activeStudy.title}
                    </h2>
                  </div>

                  {/* 4-Column Hairline Telemetry Metrics */}
                  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#8a6c4b]/35 bg-[#8a6c4b]/30 sm:grid-cols-4">
                    <div className="bg-[#0d2219]/92 px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#a8a296] uppercase">
                        Thermal regime
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-[#f5f1e8]">
                        {activeStudy.parameters.temperatureC}
                        <span className="ml-1 text-xs font-normal text-[#a8a296]">°C</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#d6cfc2]">
                        {activeStudy.parameters.temperatureLabel}
                      </p>
                    </div>
                    <div className="bg-[#0d2219]/92 px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#a8a296] uppercase">
                        Process pH
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-amber-300">
                        {activeStudy.parameters.phValue.toFixed(1)}
                        <span className="ml-1 text-xs font-normal text-[#a8a296]">pH</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#d6cfc2]">
                        {activeStudy.parameters.phRangeLabel}
                      </p>
                    </div>
                    <div className="bg-[#0d2219]/92 px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#a8a296] uppercase">
                        Duration
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-[#f5f1e8]">
                        {activeStudy.parameters.durationHours}
                        <span className="ml-1 text-xs font-normal text-[#a8a296]">hrs</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#d6cfc2]">
                        {activeStudy.parameters.durationLabel}
                      </p>
                    </div>
                    <div className="bg-[#0d2219]/92 px-4 py-3.5">
                      <p className="text-[11px] font-medium tracking-wide text-[#a8a296] uppercase">
                        Indexed compounds
                      </p>
                      <p className="font-mono-num mt-1 text-xl font-semibold text-emerald-300">
                        {activeStudy.compounds.length}
                        <span className="ml-1 text-xs font-normal text-[#a8a296]">IDs</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#d6cfc2]">
                        FooDB / IMPPAT entries
                      </p>
                    </div>
                  </div>
                </section>

                <section aria-label="Five-pillar research breakdown" className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-sm font-semibold tracking-wide text-amber-300 uppercase">
                      Five-Pillar Comparative Grid
                    </h3>
                    <span className="text-xs text-[#d6cfc2]">
                      Evidence: {activeStudy.literatureReview.evidenceStrength}
                    </span>
                  </div>
                  <FivePillarGrid study={activeStudy} />
                </section>
              </div>
            )}

            {/* Hub 3: Cross-Study Comparative Matrix */}
            {activeHub === 'cross-matrix' && (
              <div role="tabpanel" className="space-y-5">
                <section className="border-b border-[#8a6c4b]/30 pb-5">
                  <p className="font-mono-num text-xs text-amber-300">
                    {allStudies.length} archived records
                  </p>
                  <h2 className="mt-1.5 text-[clamp(1.5rem,2.8vw,2.15rem)] font-semibold tracking-[-0.02em] text-[#f5f1e8]">
                    Comparative Archive Matrix
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-[#d6cfc2]">
                    Side-by-side alignment of archaeological processing methods, FooDB/IMPPAT compounds, theoretical gut-brain signaling pathways, Charaka Saṃhitā citations, and primary literature reviews.
                  </p>
                </section>
                <CompareAllTable
                  studies={allStudies}
                  onOpenStudy={(id) => {
                    setSelectedId(id);
                    setActiveHub('five-pillar');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            )}

            {/* Hub 4: Comparative Biochemical & Thermal Charts */}
            {activeHub === 'charts' && (
              <div role="tabpanel" className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#8a6c4b]/30 pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-[#f5f1e8]">
                      Comparative Bio-Gastronomy Analytics
                    </h2>
                    <p className="mt-0.5 text-xs text-[#d6cfc2]">
                      Compare processing indices, pH regimes, thermal input, and durations across every archived study.
                    </p>
                  </div>
                  <span className="text-xs text-amber-300">
                    Select any bar to open its 5-pillar view
                  </span>
                </div>
                <ComparativeCharts
                  studies={allStudies}
                  selectedId={activeStudy.id}
                  onSelectStudy={(id) => {
                    setSelectedId(id);
                    setActiveHub('five-pillar');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            )}

            {/* Hub 5: JSON Schema Importer & Dataset Studio */}
            {activeHub === 'json-studio' && (
              <div role="tabpanel">
                <JsonImportPanel onImportStudies={handleImportStudies} />
              </div>
            )}

            {/* Hub 6: Copilot Research Search (Prehistoric Sunrise & Evidence Review) */}
            {activeHub === 'copilot-research' && (
              <div role="tabpanel">
                <CopilotResearchSearch
                  archiveStudies={allStudies}
                  onTransferToArchive={(study) => handleImportStudies([study])}
                />
              </div>
            )}

            {/* Hub 7: Claude Research Search (Server-Side Web-Grounded Proxy) */}
            {activeHub === 'claude-research' && (
              <div role="tabpanel">
                <ClaudeResearchSearch />
              </div>
            )}

            {/* Hub 8: ChatGPT Web-Grounded Research Search */}
            {activeHub === 'chatgpt-research' && (
              <div role="tabpanel"><ChatGPTResearchSearch /></div>
            )}

            {/* Hub 9: Cadence Cinematic Introduction */}
            {activeHub === 'cinematic-intro' && (
              <div role="tabpanel"><CadenceCinematicIntro /></div>
            )}

            {/* Hub 10: Documentary Screening Room */}
            {activeHub === 'documentary' && (
              <div role="tabpanel">
                <DocumentaryPlayer />
              </div>
            )}

            {/* Licensing Banner & Academic Scope Footer Notice */}
            <footer className="expedition-panel space-y-3 rounded-xl p-5 text-xs text-[#d6cfc2]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8a6c4b]/25 pb-3.5">
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-amber-300">
                    Enterprise licensing
                    <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
                    Academic R&amp;D collaboration
                    <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
                    EdTech white-labeling
                  </p>
                  <p className="max-w-2xl text-sm font-semibold text-[#f5f1e8]">
                    Available for custom knowledge-graph integration, Ayurvedic cheminformatics screening, and interactive EdTech deployment
                  </p>
                </div>
                <a
                  href="mailto:bhuyanamitnishanka@gmail.com?subject=Research%20Collaboration%20%2F%20Licensing%20Inquiry%20-%20Paleo-Ayurveda%20Workstation"
                  className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-emerald-50 transition-colors hover:bg-emerald-600"
                >
                  Partner or license this platform
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-[#b8b2a6]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <p>
                  <strong className="text-[#d6cfc2]">Research Scope Notice:</strong>{' '}
                  This workstation is built strictly for paleoanthropological, archaeological, ethnobotanical, and biochemical literature synthesis. It does not provide medical diagnoses or clinical prescriptions.
                </p>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
