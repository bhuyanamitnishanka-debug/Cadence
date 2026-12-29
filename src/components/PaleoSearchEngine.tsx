import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  ExternalLink,
  PlusCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import { PRE_INDEXED_TOPICS, PreIndexedTopic } from '../data/preIndexedTopics';
import { CaseStudy } from '../types';

interface PaleoSearchEngineProps {
  externalKeyword?: { term: string; nonce: number } | null;
  onImportNewStudy: (study: CaseStudy) => void;
}

interface ActiveTopicView {
  title: string;
  category: string;
  era: string;
  historyAndBehavior: string;
  biologyAndZoology: string;
  chemistryAndGastronomy: string;
  studyPayload: Omit<CaseStudy, 'id' | 'isUserImported'>;
  source: 'offline' | 'ai';
}

function toActiveView(topic: PreIndexedTopic): ActiveTopicView {
  return {
    title: topic.title,
    category: topic.category,
    era: topic.era,
    historyAndBehavior: topic.historyAndBehavior,
    biologyAndZoology: topic.biologyAndZoology,
    chemistryAndGastronomy: topic.chemistryAndGastronomy,
    studyPayload: topic.studyPayload,
    source: 'offline',
  };
}

function buildCaseStudyFromPayload(
  payload: Omit<CaseStudy, 'id' | 'isUserImported'>
): CaseStudy {
  const slug = payload.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);
  return {
    ...payload,
    id: `${slug || 'study'}-${Date.now().toString(36).slice(-5)}`,
    isUserImported: true,
  };
}

export const PaleoSearchEngine: React.FC<PaleoSearchEngineProps> = ({
  externalKeyword,
  onImportNewStudy,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState<ActiveTopicView>(() =>
    toActiveView(PRE_INDEXED_TOPICS[0])
  );
  const [statusMsg, setStatusMsg] = useState<{
    text: string;
    tone: 'info' | 'success' | 'error';
  } | null>(null);

  // Sync clicks from the MigrationHeaderBanner corridor nodes
  useEffect(() => {
    if (!externalKeyword?.term) return;
    const term = externalKeyword.term.toLowerCase();
    const match = PRE_INDEXED_TOPICS.find(
      (item) =>
        item.id.toLowerCase().includes(term) ||
        item.keywords.some((k) => k.toLowerCase().includes(term)) ||
        item.title.toLowerCase().includes(term)
    );
    if (match) {
      setActiveTopic(toActiveView(match));
      setQuery(match.shortLabel);
      setStatusMsg({
        text: `Loaded corridor dossier: "${match.title}".`,
        tone: 'info',
      });
    }
  }, [externalKeyword]);

  const runLiveAISearch = async (searchText: string) => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const response = await fetch('/api/paleo-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchText }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatusMsg({
          text:
            data?.error ??
            'Unable to complete live synthesis right now. Try browsing the pre-indexed topics below.',
          tone: 'error',
        });
        return;
      }

      if (data?.topicSummary && data?.study) {
        const synthesizedStudy = buildCaseStudyFromPayload(data.study);
        setActiveTopic({
          ...data.topicSummary,
          studyPayload: data.study,
          source: 'ai',
        });
        onImportNewStudy(synthesizedStudy);
        setStatusMsg({
          text: `Synthesized and added "${synthesizedStudy.title}" to the 5-pillar archive and charts.`,
          tone: 'success',
        });
      } else {
        setStatusMsg({
          text: 'The search service returned an incomplete record. Please try rephrasing your topic.',
          tone: 'error',
        });
      }
    } catch {
      setStatusMsg({
        text: 'Could not reach the research synthesis endpoint. Offline pre-indexed topics and external academic links remain available below.',
        tone: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawQ = query.trim();
    const cleanQ = rawQ.toLowerCase();
    if (!cleanQ) return;

    const localMatch = PRE_INDEXED_TOPICS.find(
      (item) =>
        item.title.toLowerCase().includes(cleanQ) ||
        item.shortLabel.toLowerCase().includes(cleanQ) ||
        item.keywords.some((k) => cleanQ.includes(k.toLowerCase()))
    );

    if (localMatch) {
      setActiveTopic(toActiveView(localMatch));
      setStatusMsg({
        text: `Matched pre-indexed dossier: "${localMatch.title}". Click "Synthesize with AI" for a fresh custom analysis.`,
        tone: 'info',
      });
      return;
    }

    await runLiveAISearch(rawQ);
  };

  const linkQuery = query.trim() || activeTopic.title;

  return (
    <section
      id="paleo-search-engine"
      aria-label="Paleo and Bio-Gastronomy Search Engine"
      className="expedition-card rounded-xl p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#8a6c4b]/30 pb-3">
        <div className="flex items-center gap-2 text-amber-300">
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Paleo Search Engine
          </h2>
        </div>
        <p className="text-xs text-[#b8b2a6]">
          History · Biology · Zoology · Behavior · Chemistry
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#a8a296]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: Sivapithecus, Narmada human, fire cooking, Bhimbetka, El Sidrón, Denisovan..."
            aria-label="Search archaeological and bio-gastronomy topics"
            className="h-10 w-full rounded-lg border border-[#8a6c4b]/45 bg-[#091b14]/90 pr-4 pl-10 text-sm text-[#f5f1e8] placeholder:text-[#8f897d] focus:border-amber-400 focus:outline-none"
          />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-br from-amber-600 to-amber-700 px-4 text-xs font-semibold text-amber-50 transition-opacity hover:from-amber-500 hover:to-amber-600 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loading ? 'Searching...' : 'Search'}</span>
          </button>
          <button
            type="button"
            disabled={loading || !query.trim()}
            onClick={() => runLiveAISearch(query.trim())}
            title="Synthesize a new 5-pillar study using Gemini"
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-500/50 bg-emerald-950/60 px-3.5 text-xs font-medium text-emerald-200 transition-colors hover:border-emerald-400 hover:bg-emerald-900/70 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loading ? 'Synthesizing...' : 'Synthesize AI'}</span>
          </button>
        </div>
      </form>

      {/* 11 Quick-Select Pre-Indexed Topic Controls */}
      <div
        role="group"
        aria-label="Pre-indexed expedition topics"
        className="mt-3.5 flex flex-wrap gap-1.5"
      >
        {PRE_INDEXED_TOPICS.map((topic) => {
          const isActive = activeTopic.title === topic.title;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setActiveTopic(toActiveView(topic));
                setQuery(topic.shortLabel);
                setStatusMsg(null);
              }}
              aria-pressed={isActive}
              className={`cursor-pointer whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-amber-400 bg-amber-600/90 text-amber-50'
                  : 'border-[#8a6c4b]/35 bg-[#0a1d16]/75 text-[#d6cfc2] hover:border-amber-500/60 hover:text-[#f5f1e8]'
              }`}
            >
              {topic.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Status Feedback */}
      {statusMsg && (
        <div
          role={statusMsg.tone === 'error' ? 'alert' : 'status'}
          className={`mt-3.5 rounded-lg border px-3.5 py-2.5 text-xs ${
            statusMsg.tone === 'error'
              ? 'border-red-500/50 bg-red-950/50 text-red-200'
              : statusMsg.tone === 'success'
              ? 'border-emerald-500/50 bg-emerald-950/50 text-emerald-200'
              : 'border-amber-500/35 bg-[#12261e]/85 text-[#d6cfc2]'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Active 3-Dimension Research Card */}
      <div className="mt-4 rounded-lg border border-[#8a6c4b]/35 bg-[#091913]/85 p-4 sm:p-5">
        <div className="flex flex-col gap-3 border-b border-[#8a6c4b]/25 pb-3.5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs text-amber-300">
              {activeTopic.category}
              <span aria-hidden="true" className="mx-1.5 text-[#8a6c4b]">·</span>
              <span className="text-[#b8b2a6]">
                {activeTopic.source === 'ai' ? 'AI-synthesized record' : 'Pre-indexed dossier'}
              </span>
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[#f5f1e8]">
              {activeTopic.title}
            </h3>
            <p className="font-mono-num mt-0.5 text-xs text-[#a8a296]">
              {activeTopic.era}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const built = buildCaseStudyFromPayload(activeTopic.studyPayload);
              onImportNewStudy(built);
              setStatusMsg({
                text: `Added "${built.title}" to the 5-pillar archive, sidebar, and charts.`,
                tone: 'success',
              });
            }}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-700 px-3.5 text-xs font-semibold text-emerald-50 transition-colors hover:bg-emerald-600"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Load into 5-Pillar Archive</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="border-t border-[#8a6c4b]/25 pt-3 md:border-t-0 md:pt-0">
            <h4 className="text-xs font-semibold tracking-wide text-amber-300 uppercase">
              History &amp; Behavior
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d6cfc2]">
              {activeTopic.historyAndBehavior}
            </p>
          </div>

          <div className="border-t border-[#8a6c4b]/25 pt-3 md:border-t-0 md:pt-0">
            <h4 className="text-xs font-semibold tracking-wide text-emerald-300 uppercase">
              Biology &amp; Zoology
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d6cfc2]">
              {activeTopic.biologyAndZoology}
            </p>
          </div>

          <div className="border-t border-[#8a6c4b]/25 pt-3 md:border-t-0 md:pt-0">
            <h4 className="text-xs font-semibold tracking-wide text-teal-300 uppercase">
              Chemistry &amp; Gastronomy
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d6cfc2]">
              {activeTopic.chemistryAndGastronomy}
            </p>
          </div>
        </div>

        {/* Unified Multi-AI, Digital Library & Encyclopedia Research Hub */}
        <div className="mt-4 space-y-3 border-t border-[#8a6c4b]/25 pt-3.5 text-xs">
          {/* Row 1: Companion AI Research Engines */}
          <div>
            <p className="mb-2 text-[11px] font-medium tracking-wide text-amber-300">
              Launch companion AI engines for “{linkQuery}”
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://copilot.microsoft.com/?q=${encodeURIComponent(
                  `Provide a rigorous paleoanthropology, biology, zoology, and Ayurvedic biochemistry analysis (distinguishing established evidence from hypotheses) of: ${linkQuery}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-indigo-400/45 bg-indigo-950/80 px-3 py-1.5 font-medium text-indigo-200 transition-colors hover:border-indigo-300 hover:bg-indigo-900/80"
              >
                <span>Copilot AI</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href="https://www.britannica.com/chatbot"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-yellow-400/45 bg-yellow-950/80 px-3 py-1.5 font-medium text-yellow-200 transition-colors hover:border-yellow-300 hover:bg-yellow-900/80"
              >
                <span>Britannica AI Chatbot</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://claude.ai/new?q=${encodeURIComponent(
                  `Analyze the evolutionary biology, dietary chemistry, and classical Indian parallels (labeling established evidence vs hypotheses) of: ${linkQuery}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-orange-400/45 bg-orange-950/80 px-3 py-1.5 font-medium text-orange-200 transition-colors hover:border-orange-300 hover:bg-orange-900/80"
              >
                <span>Claude AI</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://chatgpt.com/?q=${encodeURIComponent(
                  `Provide a structured paleoanthropology, zoology, and biochemical analysis (separating verified findings from hypotheses) of: ${linkQuery}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-950/80 px-3 py-1.5 font-medium text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-900/80"
              >
                <span>ChatGPT</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Row 2: Digital Libraries, Databases & Encyclopedias */}
          <div>
            <p className="mb-2 text-[11px] font-medium tracking-wide text-[#d6cfc2]">
              Cross-verify in digital libraries &amp; encyclopedias
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://www.britannica.com/search?query=${encodeURIComponent(linkQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-950/75 px-2.5 py-1.5 font-medium text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-900/80"
              >
                <span>Britannica Encyclopedia</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://scholar.google.com/scholar?q=${encodeURIComponent(
                  `${linkQuery} paleolithic anthropology biochemistry`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/45 bg-sky-950/75 px-2.5 py-1.5 font-medium text-sky-200 transition-colors hover:border-sky-300 hover:bg-sky-900/80"
              >
                <BookOpen className="h-3 w-3" aria-hidden="true" />
                <span>Google Scholar</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://ndl.iitkgp.ac.in/result?q=${encodeURIComponent(
                  JSON.stringify({
                    t: 'search',
                    k: linkQuery,
                    s: [],
                    b: { filters: [] },
                  })
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-rose-400/45 bg-rose-950/75 px-2.5 py-1.5 font-medium text-rose-200 transition-colors hover:border-rose-300 hover:bg-rose-900/80"
              >
                <span>NDLI (India)</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://archive.org/search?query=${encodeURIComponent(linkQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-teal-400/45 bg-teal-950/75 px-2.5 py-1.5 font-medium text-teal-200 transition-colors hover:border-teal-300 hover:bg-teal-900/80"
              >
                <span>Internet Archive</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(linkQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-400/45 bg-slate-900/80 px-2.5 py-1.5 font-medium text-slate-200 transition-colors hover:border-slate-300 hover:bg-slate-800"
              >
                <span>Wikipedia</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://grokipedia.com/search?q=${encodeURIComponent(linkQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-400/45 bg-stone-900/80 px-2.5 py-1.5 font-medium text-stone-200 transition-colors hover:border-stone-300 hover:bg-stone-800"
              >
                <span>Grokipedia</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(linkQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#8a6c4b]/40 bg-[#112a21] px-2.5 py-1.5 font-medium text-[#d6cfc2] transition-colors hover:border-emerald-400 hover:text-emerald-200"
              >
                <span>PubMed</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`https://foodb.ca/unearth/q?query=${encodeURIComponent(linkQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#8a6c4b]/40 bg-[#112a21] px-2.5 py-1.5 font-medium text-[#d6cfc2] transition-colors hover:border-teal-400 hover:text-teal-200"
              >
                <span>FooDB</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
