import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Languages,
  Pause,
  Play,
  PlusCircle,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import prehistoricValleyImg from '../assets/images/prehistoric_valley_1798558645796.jpg';
import { PRE_INDEXED_TOPICS, PreIndexedTopic } from '../data/preIndexedTopics';
import {
  CaseStudy,
  CitationSource,
  EvidenceTier,
  ResearchBriefRecord,
  VerifiedFinding,
} from '../types';
import {
  exportResearchBriefJSON,
  exportResearchBriefMarkdown,
  loadExpeditionNotes,
  saveExpeditionNotes,
} from '../utils/researchExport';
import { ResearchEvidencePanel } from './ResearchEvidencePanel';

interface CopilotResearchSearchProps {
  archiveStudies: CaseStudy[];
  onTransferToArchive: (study: CaseStudy) => void;
}

const SUGGESTED_QUERIES: { en: string; hi: string; keyword: string }[] = [
  {
    en: 'Sivapithecus Shivalik diet',
    hi: 'शिवालिक सिवापिथेकस आहार',
    keyword: 'sivapithecus',
  },
  {
    en: 'Neanderthal bone marrow lipid chemistry',
    hi: 'निएंडरथल अस्थि-मज्जा रसायन विज्ञान',
    keyword: 'marrow',
  },
  {
    en: 'Narmada human habitat & fermentation',
    hi: 'नर्मदा मानव और किण्वन',
    keyword: 'narmada',
  },
  {
    en: 'Wood-ash alkaline leaching (Kshara)',
    hi: 'क्षार एवं राख शोधन',
    keyword: 'ash',
  },
  {
    en: 'El Sidrón botanical self-medication',
    hi: 'एल सिड्रोन वनस्पति उपयोग',
    keyword: 'sidron',
  },
  {
    en: 'Mastery of fire & Maillard chemistry',
    hi: 'अग्नि और ऊष्मा पाक रसायन',
    keyword: 'fire',
  },
];

function mapStrengthToTier(strength: CaseStudy['literatureReview']['evidenceStrength']): EvidenceTier {
  if (strength === 'High') return 'established';
  if (strength === 'Moderate') return 'preliminary';
  return 'hypothetical';
}

function buildBriefFromTopic(
  topic: PreIndexedTopic,
  query: string,
  language: 'en' | 'hi'
): ResearchBriefRecord {
  const payload = topic.studyPayload;
  const baseTier = mapStrengthToTier(payload.literatureReview.evidenceStrength);

  const findings: VerifiedFinding[] = [
    {
      id: `${topic.id}-arch`,
      claim: topic.historyAndBehavior,
      tier: baseTier,
      domain: 'Archaeology',
      rationale: `Grounded in ${payload.evidenceType} (${payload.siteRegion}, ${payload.chronology}).`,
    },
    {
      id: `${topic.id}-bio`,
      claim: topic.biologyAndZoology,
      tier: baseTier === 'established' ? 'preliminary' : 'hypothetical',
      domain: 'Biology & Zoology',
      rationale:
        'Evolutionary and dietary ecology interpretations remain constrained by fossil preservation and sample size.',
    },
    {
      id: `${topic.id}-chem`,
      claim: topic.chemistryAndGastronomy,
      tier: payload.compounds.length > 0 ? 'established' : 'preliminary',
      domain: 'Biochemistry',
      rationale:
        payload.compounds.length > 0
          ? `Linked to indexed compounds (${payload.compounds.map((c) => c.databaseId).join(', ')}).`
          : 'General chemical mechanism described in food-chemistry literature.',
    },
    {
      id: `${topic.id}-gut`,
      claim: payload.gutBrainPathway.overview,
      tier: 'hypothetical',
      domain: 'Gut-Brain Model',
      rationale:
        payload.gutBrainPathway.modelCaveat ||
        'Proposed biochemical pathway model — not a demonstrated clinical or medical outcome.',
    },
    {
      id: `${topic.id}-text`,
      claim: `${payload.charakaReference.locus} (${payload.charakaReference.sectionTitle}): ${payload.charakaReference.commentary}`,
      tier: 'unverified',
      domain: 'Textual Parallel',
      rationale:
        'Classical textual correspondence is a comparative philological analogy, not direct archaeological proof of ancient clinical efficacy.',
    },
  ];

  payload.literatureReview.openQuestions.slice(0, 2).forEach((q, idx) => {
    findings.push({
      id: `${topic.id}-q-${idx}`,
      claim: q,
      tier: 'unverified',
      domain: 'Archaeology',
      rationale: 'Open research question awaiting further assay or excavation data.',
    });
  });

  const citations: CitationSource[] = [
    ...payload.literatureReview.citations.map((c, idx) => ({
      id: `${topic.id}-lit-${idx}`,
      title: c.title,
      authors: c.authors,
      year: c.year,
      source: c.journal,
      tier: baseTier,
      url: `https://scholar.google.com/scholar?q=${encodeURIComponent(`${c.title} ${c.authors}`)}`,
    })),
    ...payload.compounds.map((comp, idx) => ({
      id: `${topic.id}-comp-${idx}`,
      title: `${comp.name} — ${comp.chemicalClass}`,
      source: comp.databaseSource,
      identifier: comp.databaseId,
      tier: 'established' as EvidenceTier,
      url: comp.databaseSource.includes('IMPPAT')
        ? `https://scholar.google.com/scholar?q=${encodeURIComponent(`${comp.name} ${comp.databaseId} IMPPAT`)}`
        : `https://foodb.ca/unearth/q?query=${encodeURIComponent(comp.name)}`,
    })),
  ];

  return {
    id: `brief-${topic.id}-${Date.now().toString(36)}`,
    query,
    language,
    generatedAt: new Date().toISOString(),
    mode: 'offline-archive',
    title: topic.title,
    era: topic.era,
    category: topic.category,
    summary: {
      historyAndBehavior: topic.historyAndBehavior,
      biologyAndZoology: topic.biologyAndZoology,
      chemistryAndGastronomy: topic.chemistryAndGastronomy,
    },
    findings,
    citations,
    linkedStudyPayload: payload,
  };
}

function buildBriefFromStudy(
  study: CaseStudy,
  query: string,
  language: 'en' | 'hi',
  mode: 'offline-archive' | 'ai-synthesis',
  topicSummary?: {
    title: string;
    category: string;
    era: string;
    historyAndBehavior: string;
    biologyAndZoology: string;
    chemistryAndGastronomy: string;
  }
): ResearchBriefRecord {
  const { id, isUserImported: _ignored, ...payload } = study;
  const baseTier = mapStrengthToTier(study.literatureReview.evidenceStrength);

  const findings: VerifiedFinding[] = [
    {
      id: `${id}-arch`,
      claim: study.processingMethod.summary,
      tier: mode === 'ai-synthesis' ? 'preliminary' : baseTier,
      domain: 'Archaeology',
      rationale:
        mode === 'ai-synthesis'
          ? 'Generated research synthesis — verify primary sources before citing.'
          : `${study.evidenceType} (${study.siteRegion}, ${study.chronology}).`,
    },
    {
      id: `${id}-lit`,
      claim: study.literatureReview.summary,
      tier: mode === 'ai-synthesis' ? 'preliminary' : baseTier,
      domain: 'Biology & Zoology',
      rationale:
        mode === 'ai-synthesis'
          ? 'Model-assisted overview; cross-check against Google Scholar and PubMed.'
          : `Archive evidence rating: ${study.literatureReview.evidenceStrength}.`,
    },
    {
      id: `${id}-gut`,
      claim: study.gutBrainPathway.overview,
      tier: 'hypothetical',
      domain: 'Gut-Brain Model',
      rationale:
        study.gutBrainPathway.modelCaveat ||
        'Theoretical biochemical pathway model — not a clinical finding.',
    },
    {
      id: `${id}-text`,
      claim: `${study.charakaReference.locus}: ${study.charakaReference.commentary}`,
      tier: 'unverified',
      domain: 'Textual Parallel',
      rationale: 'Classical textual comparison requiring independent philological evaluation.',
    },
  ];

  study.literatureReview.openQuestions.slice(0, 2).forEach((q, idx) => {
    findings.push({
      id: `${id}-oq-${idx}`,
      claim: q,
      tier: 'unverified',
      domain: 'Archaeology',
      rationale: 'Open research question pending verification.',
    });
  });

  const citations: CitationSource[] = [
    ...study.literatureReview.citations.map((c, idx) => ({
      id: `${id}-lit-${idx}`,
      title: c.title,
      authors: c.authors,
      year: c.year,
      source: c.journal,
      tier: (mode === 'ai-synthesis' ? 'unverified' : baseTier) as EvidenceTier,
      url: `https://scholar.google.com/scholar?q=${encodeURIComponent(`${c.title} ${c.authors}`)}`,
    })),
    ...study.compounds.map((comp, idx) => ({
      id: `${id}-c-${idx}`,
      title: `${comp.name} — ${comp.chemicalClass}`,
      source: comp.databaseSource,
      identifier: comp.databaseId,
      tier: (mode === 'ai-synthesis' ? 'preliminary' : 'established') as EvidenceTier,
      url: `https://foodb.ca/unearth/q?query=${encodeURIComponent(comp.name)}`,
    })),
  ];

  return {
    id: `brief-${id}-${Date.now().toString(36)}`,
    query,
    language,
    generatedAt: new Date().toISOString(),
    mode,
    title: topicSummary?.title || study.title,
    era: topicSummary?.era || study.chronology,
    category: topicSummary?.category || study.processingMethod.samskaraClass,
    summary: topicSummary
      ? {
          historyAndBehavior: topicSummary.historyAndBehavior,
          biologyAndZoology: topicSummary.biologyAndZoology,
          chemistryAndGastronomy: topicSummary.chemistryAndGastronomy,
        }
      : {
          historyAndBehavior: study.processingMethod.summary,
          biologyAndZoology: study.literatureReview.summary,
          chemistryAndGastronomy: `Parameters: ${study.parameters.temperatureLabel}, ${study.parameters.phRangeLabel}, ${study.parameters.durationLabel}.`,
        },
    findings,
    citations,
    linkedStudyPayload: payload,
  };
}

function buildCaseStudy(payload: Omit<CaseStudy, 'id' | 'isUserImported'>): CaseStudy {
  const slug = payload.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);
  return {
    ...payload,
    id: `${slug || 'copilot-study'}-${Date.now().toString(36).slice(-5)}`,
    isUserImported: true,
  };
}

export const CopilotResearchSearch: React.FC<CopilotResearchSearchProps> = ({
  archiveStudies,
  onTransferToArchive,
}) => {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [savedNotes, setSavedNotes] = useState<ResearchBriefRecord[]>(() =>
    loadExpeditionNotes()
  );
  const [activeBrief, setActiveBrief] = useState<ResearchBriefRecord>(() =>
    buildBriefFromTopic(PRE_INDEXED_TOPICS[0], PRE_INDEXED_TOPICS[0].title, 'en')
  );
  const [statusMsg, setStatusMsg] = useState<{
    text: string;
    tone: 'info' | 'success' | 'error';
  } | null>(null);

  useEffect(() => {
    saveExpeditionNotes(savedNotes);
  }, [savedNotes]);

  const handleSaveToNotes = () => {
    const alreadySaved = savedNotes.some((n) => n.title === activeBrief.title && n.mode === activeBrief.mode);
    if (alreadySaved) {
      setStatusMsg({
        text:
          language === 'hi'
            ? `"${activeBrief.title}" पहले से ही आपके Expedition Notes में सहेजा गया है।`
            : `"${activeBrief.title}" is already saved in your Expedition Notes.`,
        tone: 'info',
      });
      return;
    }
    setSavedNotes((prev) => [activeBrief, ...prev]);
    setStatusMsg({
      text:
        language === 'hi'
          ? `"${activeBrief.title}" को Expedition Notes में सहेजा गया।`
          : `Saved "${activeBrief.title}" to your local Expedition Notes.`,
      tone: 'success',
    });
  };

  const matchLocal = (raw: string): ResearchBriefRecord | null => {
    const q = raw.trim().toLowerCase();
    if (!q) return null;

    const topicMatch = PRE_INDEXED_TOPICS.find(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortLabel.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.keywords.some((k) => q.includes(k.toLowerCase()) || k.toLowerCase().includes(q))
    );
    if (topicMatch) return buildBriefFromTopic(topicMatch, raw, language);

    const studyMatch = archiveStudies.find(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.siteRegion.toLowerCase().includes(q) ||
        s.processingMethod.samskaraClass.toLowerCase().includes(q) ||
        s.compounds.some(
          (c) =>
            c.name.toLowerCase().includes(q) || c.databaseId.toLowerCase().includes(q)
        )
    );
    if (studyMatch) return buildBriefFromStudy(studyMatch, raw, language, 'offline-archive');

    return null;
  };

  const runServerSynthesis = async (rawQuery: string) => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const response = await fetch('/api/paleo-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: rawQuery }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setStatusMsg({
          text:
            data?.error ||
            (language === 'hi'
              ? 'लाइव AI बैकएंड अभी उपलब्ध नहीं है। आप सभी 11 ऑफ़लाइन विषय और अकादमिक लिंक तुरंत उपयोग कर सकते हैं।'
              : 'Live AI synthesis requires an active backend server (unavailable on static GitHub Pages). All 11 pre-indexed dossiers and academic database links remain ready to use.'),
          tone: 'error',
        });
        return;
      }

      if (data?.study) {
        const built = buildCaseStudy(data.study);
        setActiveBrief(
          buildBriefFromStudy(built, rawQuery, language, 'ai-synthesis', data.topicSummary)
        );
        setStatusMsg({
          text:
            language === 'hi'
              ? `"${built.title}" का नया शोध सारांश तैयार है। इसे 5-Pillar Archive में भेजने से पहले प्रमाण स्तर जांचें।`
              : `Synthesized research brief for "${built.title}". Review evidence labels before transferring to the 5-pillar archive.`,
          tone: 'success',
        });
      } else {
        setStatusMsg({
          text:
            language === 'hi'
              ? 'संपूर्ण शोध संरचना प्राप्त नहीं हुई। कृपया प्रश्न दोबारा लिखें।'
              : 'The research service returned an incomplete record. Try rephrasing your question.',
          tone: 'error',
        });
      }
    } catch {
      setStatusMsg({
        text:
          language === 'hi'
            ? 'बैकएंड सेवा तक पहुँच नहीं हो सकी। स्टैटिक होस्टिंग पर ऑफ़लाइन शोध डोज़ियर और बाहरी डेटाबेस लिंक उपलब्ध हैं।'
            : 'Could not reach the optional AI backend service (static hosting does not run Express). Offline archive matching and academic discovery links work directly.',
        tone: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    const local = matchLocal(trimmed);
    if (local) {
      setActiveBrief(local);
      setStatusMsg({
        text:
          language === 'hi'
            ? `ऑफ़लाइन संग्रह से मिलाया गया: "${local.title}"।`
            : `Matched offline archive dossier: "${local.title}".`,
        tone: 'info',
      });
      return;
    }

    await runServerSynthesis(trimmed);
  };

  const searchTerm = useMemo(
    () => query.trim() || activeBrief.title,
    [query, activeBrief.title]
  );

  const aiEngineLinks = [
    {
      label: 'Copilot AI',
      url: `https://copilot.microsoft.com/?q=${encodeURIComponent(
        `Provide a rigorous paleoanthropology, biology, zoology, and Ayurvedic biochemistry analysis (distinguishing established evidence from hypotheses) of: ${searchTerm}`
      )}`,
    },
    {
      label: 'Britannica AI Chatbot',
      url: 'https://www.britannica.com/chatbot',
    },
    {
      label: 'Claude AI',
      url: `https://claude.ai/new?q=${encodeURIComponent(
        `Analyze the evolutionary biology, dietary chemistry, and classical Indian parallels (labeling established evidence vs hypotheses) of: ${searchTerm}`
      )}`,
    },
    {
      label: 'ChatGPT',
      url: `https://chatgpt.com/?q=${encodeURIComponent(
        `Provide a structured paleoanthropology, zoology, and biochemical analysis (separating verified findings from hypotheses) of: ${searchTerm}`
      )}`,
    },
  ];

  const archiveLinks = [
    {
      label: 'Britannica Encyclopedia',
      url: `https://www.britannica.com/search?query=${encodeURIComponent(searchTerm)}`,
    },
    {
      label: 'Google Scholar',
      url: `https://scholar.google.com/scholar?q=${encodeURIComponent(`${searchTerm} archaeology biochemistry`)}`,
    },
    {
      label: 'PubMed',
      url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(searchTerm)}`,
    },
    {
      label: 'Crossref',
      url: `https://search.crossref.org/?q=${encodeURIComponent(searchTerm)}&from_ui=yes`,
    },
    {
      label: 'NDLI (India)',
      url: `https://ndl.iitkgp.ac.in/result?q=${encodeURIComponent(
        JSON.stringify({ t: 'search', k: searchTerm, s: [], b: { filters: [] } })
      )}`,
    },
    {
      label: 'Internet Archive',
      url: `https://archive.org/search?query=${encodeURIComponent(searchTerm)}`,
    },
    {
      label: 'Wikipedia',
      url: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(searchTerm)}`,
    },
    {
      label: 'Grokipedia',
      url: `https://grokipedia.com/search?q=${encodeURIComponent(searchTerm)}`,
    },
    {
      label: 'FooDB',
      url: `https://foodb.ca/unearth/q?query=${encodeURIComponent(searchTerm)}`,
    },
  ];

  const verificationSteps = [
    {
      num: '01',
      title: language === 'hi' ? 'स्रोत खोज' : 'Source Retrieval',
      detail: language === 'hi' ? 'Scholar / PubMed / NDLI / FooDB' : 'Scholar, PubMed, NDLI & FooDB',
    },
    {
      num: '02',
      title: language === 'hi' ? 'पहचान जांच' : 'Metadata & ID Check',
      detail: language === 'hi' ? 'लेखक, वर्ष व डेटाबेस ID सत्यापन' : 'Authors, year, and compound IDs',
    },
    {
      num: '03',
      title: language === 'hi' ? 'प्रमाण वर्गीकरण' : 'Evidence Labeling',
      detail: language === 'hi' ? 'स्थापित / प्रारंभिक / परिकल्पना / असत्यापित' : 'Established to Unverified tiers',
    },
    {
      num: '04',
      title: language === 'hi' ? 'संगति विश्लेषण' : 'Cross-Domain Review',
      detail: language === 'hi' ? 'पुरातत्व बनाम ग्रंथ संदर्भ' : 'Archaeology vs textual analogy',
    },
    {
      num: '05',
      title: language === 'hi' ? 'ट्रेसेबिलिटी' : 'Source Traceability',
      detail: language === 'hi' ? 'JSON / Markdown निर्यात' : 'Exportable JSON & Markdown reports',
    },
  ];

  return (
    <div className="parchment-shell animate-fade-in overflow-hidden rounded-xl shadow-xl">
      {/* Prehistoric Valley Scenic Hero */}
      <div className="relative min-h-[250px] overflow-hidden bg-gradient-to-br from-[#2d422e] via-[#3c594d] to-[#6b3f24] sm:min-h-[290px]">
        {!heroImgFailed && (
          <img
            src={prehistoricValleyImg}
            alt="Prehistoric tropical valley at golden sunrise with rainforest canopy, winding emerald river, mossy cliffs, and cascading waterfall"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Gentle mist drift layer (toggleable, compositor-only, respects prefers-reduced-motion) */}
        {animationsEnabled && (
          <div
            aria-hidden="true"
            className="animate-mist-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(255,238,200,0.45)_0%,transparent_55%)]"
          />
        )}

        {/* Measured contrast scrim ensuring >= 4.5:1 legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1f1810]/90 via-[#1f1810]/45 to-[#1f1810]/20"
        />

        <div className="relative z-10 flex h-full min-h-[250px] flex-col justify-between p-5 sm:min-h-[290px] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium tracking-wide text-[#f7dec0]">
              {language === 'hi'
                ? 'शोध कॉपायलट · द्विभाषी खोज व प्रमाण सत्यापन'
                : 'Evidence-First Research Explorer · Bilingual discovery'}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAnimationsEnabled((v) => !v)}
                aria-pressed={!animationsEnabled}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#1f1810]/70 px-2.5 text-xs font-medium text-[#f2e8d8] backdrop-blur-sm transition-colors hover:bg-[#1f1810]/90 hover:text-white"
              >
                {animationsEnabled ? (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>{language === 'hi' ? 'एनीमेशन रोकें' : 'Pause mist'}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>{language === 'hi' ? 'एनीमेशन चालू करें' : 'Resume mist'}</span>
                  </>
                )}
              </button>

              {/* Bilingual Language Toggle */}
              <div
              role="group"
              aria-label="Query language"
              className="inline-flex items-center rounded-md bg-[#1f1810]/70 p-1 backdrop-blur-sm"
            >
              <Languages className="mx-1.5 h-3.5 w-3.5 text-[#f7dec0]" aria-hidden="true" />
              <button
                type="button"
                aria-pressed={language === 'en'}
                onClick={() => setLanguage('en')}
                className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  language === 'en'
                    ? 'bg-[#a84b24] text-[#fff8ee]'
                    : 'text-[#f2e8d8] hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                aria-pressed={language === 'hi'}
                onClick={() => setLanguage('hi')}
                className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  language === 'hi'
                    ? 'bg-[#a84b24] text-[#fff8ee]'
                    : 'text-[#f2e8d8] hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>
            </div>
          </div>

          <div className="mt-6 max-w-3xl">
            <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-[#fff8ee]">
              {language === 'hi'
                ? 'पाषाणयुग एवं आयुर्वेद शोध प्रश्न पूछें'
                : 'Copilot Research Search'}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#f2e8d8]">
              {language === 'hi'
                ? 'पुरातत्व, जीवविज्ञान, रसायन और चरक संहिता संदर्भों को खोजें, स्थापित प्रमाण को परिकल्पना से अलग करें, और 5-Pillar कार्यक्षेत्र में भेजें।'
                : 'Explore archaeology, evolutionary biology, and food chemistry across offline dossiers and academic databases—with explicit evidence-confidence labels before archiving.'}
            </p>
          </div>
        </div>
      </div>

      {/* Warm Parchment Research Workspace */}
      <div className="space-y-6 p-5 sm:p-7">
        {/* Search Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#73634c]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'प्रश्न लिखें: निएंडरथल अस्थि-मज्जा, नर्मदा किण्वन, सिवापिथेकस...'
                    : 'Ask a research question: Sivapithecus diet, marrow lipids, Narmada fermentation...'
                }
                aria-label="Research question"
                className="h-11 w-full rounded-lg border border-[#c8b493] bg-[#fcf8f0] pr-4 pl-10 text-sm text-[#1f241e] placeholder:text-[#7c6e58] focus:border-[#a84b24] focus:outline-none"
              />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#a84b24] px-5 text-xs font-semibold text-[#fff8ee] transition-colors hover:bg-[#8e3d1c] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {loading
                    ? language === 'hi'
                      ? 'खोज रहे हैं...'
                      : 'Searching...'
                    : language === 'hi'
                    ? 'खोजें'
                    : 'Search'}
                </span>
              </button>
              <button
                type="button"
                disabled={loading || !query.trim()}
                onClick={() => runServerSynthesis(query.trim())}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#b59f7e] bg-[#ede3cf] px-4 text-xs font-semibold text-[#2d3b2f] transition-colors hover:border-[#1c5b3f] hover:text-[#1c5b3f] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'AI सारांश' : 'AI Synthesis'}</span>
              </button>
            </div>
          </div>

          {/* Suggested Topic Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-[#6a5d4a]">
              {language === 'hi' ? 'सुझाए गए विषय:' : 'Suggested:'}
            </span>
            {SUGGESTED_QUERIES.map((item) => (
              <button
                key={item.keyword}
                type="button"
                onClick={() => {
                  const label = language === 'hi' ? item.hi : item.en;
                  setQuery(label);
                  const found = matchLocal(item.keyword);
                  if (found) {
                    setActiveBrief({ ...found, query: label, language });
                    setStatusMsg({
                      text:
                        language === 'hi'
                          ? `डोज़ियर खोला गया: "${found.title}"।`
                          : `Loaded offline dossier: "${found.title}".`,
                      tone: 'info',
                    });
                  }
                }}
                className="cursor-pointer whitespace-nowrap rounded-md border border-[#d5c4a6] bg-[#efe6d4] px-2.5 py-1 text-xs font-medium text-[#3f372d] transition-colors hover:border-[#a84b24] hover:text-[#a84b24]"
              >
                {language === 'hi' ? item.hi : item.en}
              </button>
            ))}
          </div>
        </form>

        {/* Status Feedback */}
        {statusMsg && (
          <div
            role={statusMsg.tone === 'error' ? 'alert' : 'status'}
            className={`rounded-lg border px-4 py-2.5 text-xs ${
              statusMsg.tone === 'error'
                ? 'border-[#c47a69] bg-[#f4e0da] text-[#6b2618]'
                : statusMsg.tone === 'success'
                ? 'border-[#8ab49d] bg-[#e0efe6] text-[#184a32]'
                : 'border-[#d5c4a6] bg-[#ede3cf] text-[#3f372d]'
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        {/* Active Research Brief Header & Actions */}
        <div className="space-y-5 border-t border-[#d5c4a6] pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs text-[#595043]">
                <span className="font-medium text-[#a84b24]">
                  {activeBrief.mode === 'ai-synthesis'
                    ? language === 'hi'
                      ? 'AI-सहायक सारांश (समीक्षा आवश्यक)'
                      : 'AI-assisted synthesis (verify sources)'
                    : language === 'hi'
                    ? 'ऑफ़लाइन शोध संग्रह'
                    : 'Offline archive dossier'}
                </span>
                <span aria-hidden="true" className="mx-2 text-[#9e8d73]">·</span>
                <span>{activeBrief.category}</span>
                <span aria-hidden="true" className="mx-2 text-[#9e8d73]">·</span>
                <span className="font-mono-num">{activeBrief.era}</span>
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1f241e]">
                {activeBrief.title}
              </h3>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveToNotes}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#b59f7e] bg-[#ede3cf] px-3 text-xs font-semibold text-[#1f241e] transition-colors hover:border-[#a84b24] hover:text-[#a84b24]"
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'नोट्स में सहेजें' : 'Save to Notes'}</span>
              </button>
              <button
                type="button"
                onClick={() => exportResearchBriefMarkdown(activeBrief)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#b59f7e] bg-[#fcf8f0] px-3 text-xs font-semibold text-[#1f241e] transition-colors hover:border-[#a84b24] hover:text-[#a84b24]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'Markdown रिपोर्ट' : 'Export Markdown'}</span>
              </button>
              <button
                type="button"
                onClick={() => exportResearchBriefJSON(activeBrief)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#b59f7e] bg-[#fcf8f0] px-3 text-xs font-semibold text-[#1f241e] transition-colors hover:border-[#a84b24] hover:text-[#a84b24]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'JSON निर्यात' : 'Export JSON'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const built = buildCaseStudy(activeBrief.linkedStudyPayload);
                  onTransferToArchive(built);
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1c5b3f] px-3.5 text-xs font-semibold text-[#f3faf6] transition-colors hover:bg-[#164932]"
              >
                <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? '5-Pillar में भेजें'
                    : 'Transfer to 5-Pillar Archive'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 3-Dimension Synthesis */}
          <div className="grid grid-cols-1 gap-5 border-y border-[#d5c4a6] py-5 md:grid-cols-3">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#a84b24]">
                {language === 'hi' ? 'इतिहास एवं व्यवहार' : 'History & behavior'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2f2b25]">
                {activeBrief.summary.historyAndBehavior}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#1c5b3f]">
                {language === 'hi' ? 'जीवविज्ञान एवं प्राणीशास्त्र' : 'Biology & zoology'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2f2b25]">
                {activeBrief.summary.biologyAndZoology}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#395575]">
                {language === 'hi' ? 'रसायन एवं पाक विज्ञान' : 'Chemistry & gastronomy'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2f2b25]">
                {activeBrief.summary.chemistryAndGastronomy}
              </p>
            </div>
          </div>

          {/* 4-Tier Evidence Verification & Citation Explorer */}
          <ResearchEvidencePanel
            findings={activeBrief.findings}
            citations={activeBrief.citations}
            language={language}
          />
          {/* 5-Step Evidence Verification Workflow Summary */}
          <div className="border-t border-[#d5c4a6] pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-[#595043] uppercase">
              {language === 'hi'
                ? 'प्रमाण सत्यापन प्रक्रिया (5 चरण)'
                : 'Evidence verification workflow'}
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {verificationSteps.map((step) => (
                <div
                  key={step.num}
                  className="rounded-lg border border-[#d5c4a6] bg-[#ede3cf]/75 p-3"
                >
                  <p className="font-mono-num text-[11px] font-semibold text-[#a84b24]">
                    {step.num}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#1f241e]">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#595043]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Expedition Notes */}
          {savedNotes.length > 0 && (
            <div className="border-t border-[#d5c4a6] pt-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#595043] uppercase">
                {language === 'hi'
                  ? `सहेजे गए शोध नोट्स (${savedNotes.length})`
                  : `Saved Expedition Notes (${savedNotes.length})`}
              </h4>
              <div className="mt-2.5 divide-y divide-[#d5c4a6] border-y border-[#d5c4a6]">
                {savedNotes.map((note) => (
                  <div
                    key={note.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveBrief(note);
                        setQuery(note.title);
                      }}
                      className="cursor-pointer text-left font-medium text-[#1f241e] hover:text-[#a84b24]"
                    >
                      {note.title}
                      <span className="ml-2 font-mono-num font-normal text-[#6a5d4a]">
                        {note.era}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSavedNotes((prev) => prev.filter((n) => n.id !== note.id))
                      }
                      aria-label={`Remove ${note.title} from notes`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[#6b2618] transition-colors hover:bg-[#f4e0da]"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>{language === 'hi' ? 'हटाएं' : 'Remove'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Unified Multi-AI, Digital Library & Encyclopedia Verification Hub */}
        <div className="space-y-3.5 border-t border-[#d5c4a6] pt-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold text-[#a84b24]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'सहयोगी AI इंजन:' : 'Companion AI engines:'}
              </span>
            </span>
            {aiEngineLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#b59f7e] bg-[#ede3cf] px-2.5 py-1 font-semibold text-[#1f241e] transition-colors hover:border-[#a84b24] hover:text-[#a84b24]"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3 w-3 text-[#8a6c4b]" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-medium text-[#595043]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'डिजिटल लाइब्रेरी व विश्वकोश:'
                  : 'Digital libraries & encyclopedias:'}
              </span>
            </span>
            {archiveLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#d5c4a6] bg-[#fcf8f0] px-2.5 py-1 font-medium text-[#2f2b25] transition-colors hover:border-[#1c5b3f] hover:text-[#1c5b3f]"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3 w-3 text-[#8a6c4b]" aria-hidden="true" />
              </a>
            ))}
          </div>

          <p className="text-[11px] text-[#6a5d4a]">
            {language === 'hi'
              ? 'नोट: प्रमाणित Microsoft Copilot Studio / Foundry बैकएंड अभी कनेक्ट नहीं है; सभी स्थानीय डोज़ियर, प्रमाण लेबल व बाहरी डेटाबेस लिंक सक्रिय हैं।'
              : 'Integration note: Microsoft Copilot Studio / Foundry backend is optional and not connected; local dossiers, evidence labels, and academic database links run directly.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CopilotResearchSearch;
