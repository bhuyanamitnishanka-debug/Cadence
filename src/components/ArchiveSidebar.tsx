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
    <div className="expedition-panel flex h-full flex-col">
      {/* Sidebar Header */}
      <div className="border-b border-[#8a6c4b]/30 px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Case Study Archive
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono-num text-xs text-[#a8a296]">
              {studies.length} records
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#b8b2a6] hover:bg-[#19382c] hover:text-[#f5f1e8] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mode toggle */}
        <div
          role="group"
          aria-label="View mode"
          className="mt-3 grid grid-cols-2 gap-1 rounded-md border border-[#8a6c4b]/30 bg-[#071812]/80 p-1"
        >
          <button
            type="button"
            onClick={() => onChangeViewMode('single')}
            aria-pressed={viewMode === 'single'}
            className={`h-8 cursor-pointer whitespace-nowrap rounded text-xs font-medium transition-colors ${
              viewMode === 'single'
                ? 'bg-[#1b4332] text-amber-300'
                : 'text-[#a8a296] hover:text-[#f5f1e8]'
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
                ? 'bg-[#1b4332] text-amber-300'
                : 'text-[#a8a296] hover:text-[#f5f1e8]'
            }`}
          >
            Compare all
          </button>
        </div>

        {/* Search input */}
        <div className="relative mt-3">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#a8a296]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter sites, IDs, terms..."
            aria-label="Filter case studies"
            className="h-9 w-full rounded-md border border-[#8a6c4b]/35 bg-[#071812]/85 pr-3 pl-9 text-xs text-[#f5f1e8] placeholder:text-[#8c8578] focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Case Study List */}
      <nav aria-label="Case studies" className="flex-1 overflow-y-auto px-3 py-3">
        {studies.length === 0 ? (
          <p className="px-3 py-6 text-xs leading-relaxed text-[#a8a296]">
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
                        ? 'border-amber-500/60 bg-gradient-to-br from-[#1b4332]/90 to-[#332215]/85 text-[#f5f1e8]'
                        : 'border-transparent bg-transparent text-[#b8b2a6] hover:border-[#8a6c4b]/35 hover:bg-[#143025]/65 hover:text-[#f5f1e8]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-num text-[11px] text-amber-300/80">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {study.isUserImported && (
                        <span className="text-[11px] font-medium text-emerald-300">
                          Added
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-sm font-medium leading-snug ${
                        active ? 'text-[#f5f1e8]' : 'text-[#e3dccd]'
                      }`}
                    >
                      {study.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#a8a296]">
                      {study.chronology}
                    </p>
                    <p className="font-mono-num mt-1.5 text-[11px] text-[#a8a296]">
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
                      className="absolute right-2 bottom-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[#a8a296] opacity-70 transition-colors hover:bg-red-950/70 hover:text-red-300 hover:opacity-100"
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
      <div className="space-y-3 border-t border-[#8a6c4b]/30 p-4">
        <button
          type="button"
          onClick={() => {
            onJumpToImport();
            onCloseMobile();
          }}
          className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-amber-500/45 bg-amber-950/40 px-3 text-xs font-medium text-amber-200 transition-colors hover:border-amber-400 hover:bg-amber-900/50"
        >
          <FileJson2 className="h-3.5 w-3.5" />
          <span>Import JSON Study</span>
        </button>

        <p className="text-[11px] leading-relaxed text-[#a8a296]">
          Academic research archive for archaeological, textual, and biochemical comparison only. Not medical diagnosis or clinical advice.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-[296px] lg:shrink-0 lg:border-r lg:border-[#8a6c4b]/30">
        <div className="sticky top-14 h-[calc(100vh-3.5rem)]">{sidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/65 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Case study navigation"
          onClick={onCloseMobile}
        >
          <div
            className="h-full w-[296px] max-w-[85vw] border-r border-[#8a6c4b]/40"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
