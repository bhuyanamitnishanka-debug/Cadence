import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  HelpCircle,
} from 'lucide-react';
import { CitationSource, EvidenceTier, VerifiedFinding } from '../types';

interface ResearchEvidencePanelProps {
  findings: VerifiedFinding[];
  citations: CitationSource[];
  language: 'en' | 'hi';
}

const TIER_META: Record<
  EvidenceTier,
  {
    label: string;
    labelHi: string;
    textClass: string;
    icon: typeof CheckCircle2;
  }
> = {
  established: {
    label: 'Established',
    labelHi: 'स्थापित प्रमाण',
    textClass: 'text-[#1c5b3f]',
    icon: CheckCircle2,
  },
  preliminary: {
    label: 'Preliminary',
    labelHi: 'प्रारंभिक प्रमाण',
    textClass: 'text-[#8a5216]',
    icon: FlaskConical,
  },
  hypothetical: {
    label: 'Hypothetical',
    labelHi: 'परिकल्पना आधारित',
    textClass: 'text-[#395575]',
    icon: AlertCircle,
  },
  unverified: {
    label: 'Unverified',
    labelHi: 'असत्यापित / खुला प्रश्न',
    textClass: 'text-[#6e3a2b]',
    icon: HelpCircle,
  },
};

export const ResearchEvidencePanel: React.FC<ResearchEvidencePanelProps> = ({
  findings,
  citations,
  language,
}) => {
  const [tierFilter, setTierFilter] = useState<'all' | EvidenceTier>('all');

  const counts = useMemo(() => {
    const map: Record<EvidenceTier, number> = {
      established: 0,
      preliminary: 0,
      hypothetical: 0,
      unverified: 0,
    };
    for (const f of findings) {
      map[f.tier] += 1;
    }
    return map;
  }, [findings]);

  const filteredFindings = useMemo(
    () => (tierFilter === 'all' ? findings : findings.filter((f) => f.tier === tierFilter)),
    [findings, tierFilter]
  );

  const filterButtons: { id: 'all' | EvidenceTier; label: string; count: number }[] = [
    { id: 'all', label: language === 'hi' ? 'सभी' : 'All', count: findings.length },
    {
      id: 'established',
      label: language === 'hi' ? 'स्थापित' : 'Established',
      count: counts.established,
    },
    {
      id: 'preliminary',
      label: language === 'hi' ? 'प्रारंभिक' : 'Preliminary',
      count: counts.preliminary,
    },
    {
      id: 'hypothetical',
      label: language === 'hi' ? 'परिकल्पना' : 'Hypothetical',
      count: counts.hypothetical,
    },
    {
      id: 'unverified',
      label: language === 'hi' ? 'असत्यापित' : 'Unverified',
      count: counts.unverified,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Evidence Verification Breakdown */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#d5c4a6] pb-3">
          <div>
            <h3 className="text-base font-semibold text-[#1f241e]">
              {language === 'hi' ? 'प्रमाण सत्यापन स्तर' : 'Evidence Verification'}
            </h3>
            <p className="mt-0.5 text-xs text-[#595043]">
              {language === 'hi'
                ? 'सत्यापित पुरातत्व/रसायन निष्कर्षों को परिकल्पनाओं और खुले प्रश्नों से अलग रखा गया है।'
                : 'Separates peer-reviewed archaeological and biochemical evidence from theoretical models and open questions.'}
            </p>
          </div>
        </div>

        {/* Interactive Tier Filter Controls */}
        <div
          role="group"
          aria-label="Filter findings by evidence tier"
          className="flex flex-wrap gap-1.5"
        >
          {filterButtons.map((btn) => {
            const active = tierFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTierFilter(btn.id)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#a84b24] text-[#fff8ee]'
                    : 'bg-[#e7dcc7] text-[#3f372d] hover:bg-[#ddd0b6]'
                }`}
              >
                {btn.label}
                <span className="font-mono-num ml-1.5 opacity-80">{btn.count}</span>
              </button>
            );
          })}
        </div>

        {/* Findings List (Hairline-separated editorial rows, no nested pill clutter) */}
        <div className="divide-y divide-[#d5c4a6] border-y border-[#d5c4a6]">
          {filteredFindings.length === 0 ? (
            <p className="py-5 text-sm text-[#595043]">
              {language === 'hi'
                ? 'इस श्रेणी में कोई निष्कर्ष दर्ज नहीं है।'
                : 'No claims match this evidence tier for the selected topic.'}
            </p>
          ) : (
            filteredFindings.map((finding) => {
              const meta = TIER_META[finding.tier];
              const Icon = meta.icon;
              return (
                <article key={finding.id} className="py-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${meta.textClass}`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{language === 'hi' ? meta.labelHi : meta.label}</span>
                    </span>
                    <span aria-hidden="true" className="text-[#9e8d73]">·</span>
                    <span className="text-[#595043]">{finding.domain}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-[#1f241e]">
                    {finding.claim}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#595043]">
                    {finding.rationale}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Citation Explorer */}
      <div className="space-y-4 lg:col-span-5">
        <div className="border-b border-[#d5c4a6] pb-3">
          <h3 className="flex items-center gap-1.5 text-base font-semibold text-[#1f241e]">
            <BookOpen className="h-4 w-4 shrink-0 text-[#a84b24]" aria-hidden="true" />
            <span>{language === 'hi' ? 'संदर्भ व स्रोत एक्सप्लोरर' : 'Citation Explorer'}</span>
          </h3>
          <p className="mt-0.5 text-xs text-[#595043]">
            {language === 'hi'
              ? 'प्रकाशन लिंक, FooDB/IMPPAT पहचानकर्ता और प्राथमिक संदर्भ।'
              : 'Publications, database identifiers, and direct verification links.'}
          </p>
        </div>

        <div className="divide-y divide-[#d5c4a6] border-y border-[#d5c4a6]">
          {citations.length === 0 ? (
            <p className="py-5 text-xs text-[#595043]">
              {language === 'hi'
                ? 'सीधे डेटाबेस खोज लिंक नीचे उपलब्ध हैं।'
                : 'Use the academic database links below to locate primary publications.'}
            </p>
          ) : (
            citations.map((cite) => {
              const meta = TIER_META[cite.tier];
              return (
                <div key={cite.id} className="py-3.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#595043]">
                    <span className={`font-semibold ${meta.textClass}`}>
                      {language === 'hi' ? meta.labelHi : meta.label}
                    </span>
                    <span aria-hidden="true" className="text-[#9e8d73]">·</span>
                    <span>{cite.source}</span>
                    {cite.year && (
                      <>
                        <span aria-hidden="true" className="text-[#9e8d73]">·</span>
                        <span className="font-mono-num">{cite.year}</span>
                      </>
                    )}
                  </div>
                  <a
                    href={cite.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-1 inline-flex items-start gap-1.5 text-sm font-medium text-[#1f241e] underline decoration-[#b8a383] underline-offset-2 transition-colors hover:text-[#a84b24] hover:decoration-[#a84b24]"
                  >
                    <span>{cite.title}</span>
                    <ExternalLink
                      className="mt-1 h-3 w-3 shrink-0 text-[#8a6c4b] group-hover:text-[#a84b24]"
                      aria-hidden="true"
                    />
                  </a>
                  {(cite.authors || cite.identifier) && (
                    <p className="mt-1 text-xs text-[#595043]">
                      {cite.authors && <span>{cite.authors}</span>}
                      {cite.authors && cite.identifier && (
                        <span aria-hidden="true" className="mx-1.5 text-[#9e8d73]">·</span>
                      )}
                      {cite.identifier && (
                        <span className="font-mono-num font-medium text-[#1c5b3f]">
                          {cite.identifier}
                        </span>
                      )}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
