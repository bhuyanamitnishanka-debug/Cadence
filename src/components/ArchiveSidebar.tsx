import { FileJson2, Search, Trash2, X } from 'lucide-react';
import { CaseStudy } from '../types';

interface ArchiveSidebarProps {
  studies: CaseStudy[];
  selectedId: string;
  viewMode: 'single' | 'compare';
  searchQuery: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSearchChange: (q: string) => void;
  onSelectStudy: (id: string) => void;
  onDeleteImported: (id: string) => void;
  onChangeViewMode: (mode: 'single' | 'compare') => void;
  onJumpToImport: () => void;
}

export function ArchiveSidebar({
  studies,
  selectedId,
  viewMode,
  searchQuery,
  mobileOpen,
  onCloseMobile,
  onSearchChange,
  onSelectStudy,
  onDeleteImported,
  onChangeViewMode,
  onJumpToImport,
}: ArchiveSidebarProps) {
  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0f172a]">
      {/* Sidebar Header */}
      <div className="border-b border-[#1f2b40] px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wider text-[#9aa7bc] uppercase">
            Case Study Archive
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono-num text-xs text-[#6c7a93]">
              {studies.length} records
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#9aa7bc] hover:bg-[#162033] hover:text-[#e5eaf2] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mode toggle */}
        <div
          role="group"
          aria-label="View mode"
          className="mt-3 grid grid-cols-2 gap-1 rounded-md bg-[#0b1120] p-1 border border-[#1f2b40]"
        >
          <button
            type="button"
            onClick={() => onChangeViewMode('single')}
            aria-pressed={viewMode === 'single'}
            className={`h-8 cursor-pointer whitespace-nowrap rounded text-xs font-medium transition-colors ${
              viewMode === 'single'
                ? 'bg-[#162033] text-[#22d3ee]'
                : 'text-[#9aa7bc] hover:text-[#e5eaf2]'
            }`}
          >
            Single study
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('compare')}
            aria-pressed={viewMode === 'compare'}
            className={`h-8 cursor-pointer whitespace-nowrap rounded text-xs font-medium transition-colors ${
              viewMode === 'compare'
                ? 'bg-[#162033] text-[#22d3ee]'
                : 'text-[#9aa7bc] hover:text-[#e5eaf2]'
            }`}
          >
            Compare all
          </button>
        </div>

        {/* Search input */}
        <div className="relative mt-3">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6c7a93]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter sites, IDs, terms..."
            aria-label="Filter case studies"
            className="h-9 w-full rounded-md border border-[#1f2b40] bg-[#0b1120] pr-3 pl-9 text-xs text-[#e5eaf2] placeholder:text-[#6c7a93] focus:border-[#22d3ee] focus:outline-none"
          />
        </div>
      </div>

      {/* Case Study List */}
      <nav aria-label="Case studies" className="flex-1 overflow-y-auto px-3 py-3">
        {studies.length === 0 ? (
          <p className="px-3 py-6 text-xs leading-relaxed text-[#6c7a93]">
            No studies match “{searchQuery}”. Clear the filter to view all archived records.
          </p>
        ) : (
          <ul className="space-y-1">
            {studies.map((study, index) => {
              const active = viewMode === 'single' && study.id === selectedId;
              return (
                <li key={study.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStudy(study.id);
                      onCloseMobile();
                    }}
                    className={`w-full cursor-pointer rounded-md border px-3 py-3 text-left transition-colors ${
                      active
                        ? 'border-[#0e7490] bg-[#0e2c38]/75 text-[#e5eaf2]'
                        : 'border-transparent bg-transparent text-[#9aa7bc] hover:border-[#1f2b40] hover:bg-[#162033]/70 hover:text-[#e5eaf2]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-num text-[11px] text-[#6c7a93]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {study.isUserImported && (
                        <span className="text-[11px] font-medium text-[#f59e0b]">
                          Imported
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-sm font-medium leading-snug ${
                        active ? 'text-[#e5eaf2]' : 'text-[#cbd5e1]'
                      }`}
                    >
                      {study.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#6c7a93]">
                      {study.chronology}
                    </p>
                    <p className="font-mono-num mt-1.5 text-[11px] text-[#6c7a93]">
                      pH {study.parameters.phValue.toFixed(1)} · {study.compounds.length} compounds
                    </p>
                  </button>

                  {study.isUserImported && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteImported(study.id);
                      }}
                      title={`Remove ${study.title}`}
                      aria-label={`Remove imported study ${study.title}`}
                      className="absolute right-2 bottom-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[#6c7a93] opacity-70 transition-colors hover:bg-[#2a171b] hover:text-[#f87171] hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </nav>

      {/* Bottom Import Action & Research Scope Note */}
      <div className="border-t border-[#1f2b40] p-4 space-y-3">
        <button
          type="button"
          onClick={() => {
            onJumpToImport();
            onCloseMobile();
          }}
          className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#1f2b40] bg-[#162033] px-3 text-xs font-medium text-[#22d3ee] transition-colors hover:border-[#0891b2] hover:bg-[#0e2c38]"
        >
          <FileJson2 className="h-3.5 w-3.5" />
          <span>Import JSON Study</span>
        </button>

        <p className="text-[11px] leading-relaxed text-[#6c7a93]">
          Academic research archive for archaeological, textual, and biochemical comparison only. Not medical diagnosis or clinical advice.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:block lg:w-[296px] lg:shrink-0 lg:border-r lg:border-[#1f2b40]">
        <div className="sticky top-14 h-[calc(100vh-3.5rem)]">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/65 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Case study navigation"
          onClick={onCloseMobile}
        >
          <div
            className="h-full w-[296px] max-w-[85vw] border-r border-[#1f2b40]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
