import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Loader2,
  Search,
  ShieldCheck,
} from 'lucide-react';

type OutputLanguage = 'English' | 'Hindi' | 'Odia';

interface Source {
  url: string;
  title: string;
}

interface ChatGptSearchResponse {
  answer?: string;
  sources?: Source[];
  incomplete?: boolean;
  error?: string;
}

const LANGUAGE_OPTIONS: { value: OutputLanguage; label: string }[] = [
  { value: 'English', label: 'English' },
  { value: 'Hindi', label: 'हिन्दी (Hindi)' },
  { value: 'Odia', label: 'ଓଡ଼ିଆ (Odia)' },
];

const STARTER_TEMPLATES: Record<OutputLanguage, string[]> = {
  English: [
    'Evidence for fermentation and alkaline leaching in prehistoric South Asia',
    'How Denisovan EPAS1 introgression relates to high-altitude adaptation',
    'Bone marrow preservation and bark-derived compounds at Les Pradelles',
    'Compare Charaka Saṃhitā Saṃskāra principles with modern food biochemistry',
  ],
  Hindi: [
    'प्रागैतिहासिक दक्षिण एशिया में किण्वन (Fermentation) और भोजन प्रसंस्करण के पुरातात्विक प्रमाण',
    'डेनिसोवन EPAS1 जीन और उच्च-ऊँचाई अनुकूलन के वैज्ञानिक प्रमाण',
    'लेस प्रेडेल्स में बोन-मैरो संरक्षण और पौधों के जैव-रसायनों का विश्लेषण',
    'चरक संहिता के संस्कार सिद्धांतों की आधुनिक खाद्य जैव-रसायन विज्ञान से तुलना',
  ],
  Odia: [
    'ପ୍ରାଗୈତିହାସିକ ଦକ୍ଷିଣ ଏସିଆରେ କିଣ୍ୱନ (Fermentation) ଏବଂ ଖାଦ୍ୟ ପ୍ରକ୍ରିୟାକରଣର ପ୍ରତ୍ନତাত୍ତ୍ୱିକ ପ୍ରମାଣ',
    'ଡେନିସୋଭାନ୍ EPAS1 ଜିନ୍ ଏବଂ ଉଚ୍ଚ-ପାର୍ବତ୍ୟ ଅନୁକୂଳନର ବୈଜ୍ଞାନିକ ବିଶ୍ଳେଷଣ',
    'ଲେସ୍ ପ୍ରାଡେଲ୍ସରେ ବୋନ୍-ମ୍ୟାରୋ ସଂରକ୍ଷଣ ଏବଂ ଉଦ୍ଭିଦ ଜୈବ-ରସାୟନ',
    'ଚରକ ସଂହିତାର ସଂସ୍କାର ସିଦ୍ଧାନ୍ତ ସହିତ ଆଧୁନିକ ଖାଦ୍ୟ ଜୈବ-ରସାୟନର ତୁଳନା',
  ],
};

function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ChatGptResearchSearch() {
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState<OutputLanguage>('English');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState<Source[]>([]);
  const [incomplete, setIncomplete] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const trimmedQuery = query.trim();
  const chatGptDeepLink = `https://chatgpt.com/?q=${encodeURIComponent(
    trimmedQuery
      ? `You are an academic research assistant for paleoanthropology, archaeology, ethnobotany, food chemistry, and Ayurvedic textual studies. Label each finding Established, Preliminary, Hypothetical, or Unverified, and never invent citations or database IDs. Answer in ${language}: ${trimmedQuery}`
      : 'Synthesize archaeological, biochemical, and Ayurvedic Saṃskāra perspectives on prehistoric food processing.'
  )}`;

  const search = async (e: FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) {
      setError('Enter a research question before searching.');
      return;
    }

    setLoading(true);
    setError('');
    setAnswer('');
    setSources([]);
    setIncomplete(false);
    setCopied(false);

    try {
      const res = await fetch('/api/chatgpt-search', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query: trimmedQuery, language }),
      });

      const contentType = res.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Server-side ChatGPT search is unavailable on static hosting. Use "Open in ChatGPT" below to run this query directly.'
        );
      }

      const data = (await res.json()) as ChatGptSearchResponse;
      if (!res.ok) {
        throw new Error(data.error ?? `Request failed (${res.status}).`);
      }

      const safeSources = Array.isArray(data.sources)
        ? data.sources.filter(
            (s): s is Source =>
              typeof s?.url === 'string' &&
              typeof s?.title === 'string' &&
              isSafeHttpUrl(s.url)
          )
        : [];

      setAnswer(
        typeof data.answer === 'string' && data.answer.trim()
          ? data.answer
          : 'No answer returned. Try rephrasing the question.'
      );
      setSources(safeSources);
      setIncomplete(Boolean(data.incomplete));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not reach the server-side ChatGPT search route.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAnswer = async () => {
    if (!answer) return;
    const citationBlock =
      sources.length > 0
        ? `\n\nSources:\n${sources.map((s) => `- ${s.title}: ${s.url}`).join('\n')}`
        : '';
    try {
      await navigator.clipboard.writeText(`${answer}${citationBlock}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const fieldClasses =
    'w-full rounded-lg border border-[#8a6c4b]/50 bg-[#0d241b] px-3.5 py-2.5 text-sm text-[#f5f1e8] placeholder-[#8f897e] transition-colors focus:border-amber-400 focus:outline-none';

  return (
    <section className="expedition-panel space-y-5 rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-[#f5f1e8] sm:text-xl">
              ChatGPT Research Search
            </h2>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-[#d6cfc2] sm:text-sm">
            Live web-grounded literature synthesis powered by the OpenAI Responses API with automatic citation extraction in English, Hindi, and Odia.
          </p>
          <p className="text-xs text-[#a8a296]">
            OpenAI Responses API
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            Web Search tool
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            EN / हिन्दी / ଓଡ଼ିଆ
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-emerald-500/35 bg-emerald-950/70 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Server-Side Proxy</span>
        </div>
      </div>

      {/* Trilingual Research Question Templates */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-amber-300">
          Sample research questions ({language})
        </p>
        <div className="flex flex-wrap gap-2">
          {STARTER_TEMPLATES[language].map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setQuery(prompt)}
              className="cursor-pointer rounded-lg border border-[#8a6c4b]/40 bg-[#0d2219]/80 px-3 py-1.5 text-left text-xs text-[#d6cfc2] transition-colors hover:border-amber-400/70 hover:text-amber-200"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={search} className="space-y-3">
        <label className="block space-y-1.5 text-xs font-medium text-[#d6cfc2]">
          <span>Research question</span>
          <textarea
            rows={3}
            maxLength={1500}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a question about prehistoric food processing, archaeological sites, FooDB/IMPPAT compounds, or Charaka Saṃhitā..."
            className={fieldClasses}
          />
        </label>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Output language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as OutputLanguage)}
            className={`${fieldClasses} !w-auto`}
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 px-4 py-2.5 text-sm font-semibold text-emerald-50 transition-colors hover:from-emerald-500 hover:to-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Searching…</span>
              </>
            ) : (
              <>
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Search with ChatGPT</span>
              </>
            )}
          </button>

          <a
            href={chatGptDeepLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-500/45 bg-amber-950/50 px-3.5 py-2.5 text-xs font-semibold text-amber-200 transition-colors hover:border-amber-400 hover:bg-amber-900/60"
          >
            <span>Open in ChatGPT</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </form>

      <div aria-live="polite" className="space-y-4 text-sm">
        {error && (
          <div className="rounded-lg border border-amber-500/40 bg-amber-950/45 px-4 py-3 text-xs leading-relaxed text-amber-200 sm:text-sm">
            {error}
          </div>
        )}

        {answer && (
          <div className="space-y-3 rounded-lg border border-[#8a6c4b]/35 bg-[#0b1f17]/90 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 border-b border-[#8a6c4b]/25 pb-2.5">
              <span className="text-xs font-semibold text-emerald-300">
                ChatGPT Web-Grounded Synthesis · {language}
              </span>
              <button
                type="button"
                onClick={handleCopyAnswer}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#8a6c4b]/40 bg-[#0d241b] px-2.5 py-1 text-[11px] font-medium text-[#d6cfc2] transition-colors hover:border-amber-400 hover:text-amber-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="max-w-3xl whitespace-pre-wrap leading-relaxed text-[#f0ebe1]">
              {answer}
            </p>

            {incomplete && (
              <p className="rounded-md border border-amber-500/35 bg-amber-950/40 px-3 py-2 text-xs text-amber-200">
                Response reached the output token limit. Try asking a narrower research question.
              </p>
            )}
          </div>
        )}

        {sources.length > 0 && (
          <div className="space-y-2 rounded-lg border border-[#8a6c4b]/30 bg-[#0d2219]/80 p-4">
            <h3 className="text-xs font-semibold text-amber-300">
              Cited sources ({sources.length})
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-xs sm:text-sm">
              {sources.map((s) => (
                <li key={s.url} className="text-[#d6cfc2]">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber-200 underline decoration-amber-500/40 underline-offset-2 hover:text-amber-100 hover:decoration-amber-300"
                  >
                    <span>{s.title}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="text-[11px] leading-relaxed text-[#a8a296]">
        Live web search uses the server-side{' '}
        <code className="font-mono-num text-[#d6cfc2]">/api/chatgpt-search</code> route backed by{' '}
        <code className="font-mono-num text-[#d6cfc2]">OPENAI_API_KEY</code> in server secrets—never entered or stored in the browser. API usage is billed separately from a ChatGPT subscription. On static hosts like GitHub Pages, use <strong>Open in ChatGPT</strong> above. Literature research only, not medical advice.
      </p>
    </section>
  );
}
