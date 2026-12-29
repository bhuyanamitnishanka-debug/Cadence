import { FormEvent, useState } from 'react';
import {
  Check, Copy, ExternalLink, Loader2, Search, ShieldCheck, Sparkles,
} from 'lucide-react';

interface Source { url: string; title: string }
interface SearchResponse { answer?: string; sources?: Source[]; error?: string; incomplete?: boolean }

const STARTERS = [
  'What archaeological evidence supports prehistoric plant processing in South Asia?',
  'Compare Neanderthal food processing evidence at El Sidrón and other sites.',
  'What is known about fermentation and resistant starch in ancient food systems?',
  'Evaluate the historical relationship between Charaka Saṃhitā Saṃskāra concepts and modern food processing.',
];

function safeUrl(value: string) {
  try { const url = new URL(value); return url.protocol === 'https:' || url.protocol === 'http:'; }
  catch { return false; }
}

export function ChatGPTResearchSearch() {
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState<'English' | 'Hindi' | 'Odia'>('English');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState<Source[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const prompt = query.trim() || 'Explore archaeological, biochemical, and historical evidence for prehistoric food processing.';
  const chatgptLink = 'https://chatgpt.com/?q=' + encodeURIComponent(
    'Act as a careful academic research assistant. Distinguish Established, Preliminary, Hypothetical, and Unverified claims. Never invent citations or database identifiers. This is historical and literature research, not medical advice. Answer in ' + language + ': ' + prompt
  );

  async function search(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) { setError('Enter a research question before searching.'); return; }
    setLoading(true); setError(''); setAnswer(''); setSources([]); setCopied(false);
    try {
      const response = await fetch('/api/chatgpt-search', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query: query.trim(), language }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('The live ChatGPT API is unavailable on GitHub Pages alone. Configure the server endpoint, or use Open in ChatGPT.');
      }
      const data = await response.json() as SearchResponse;
      if (!response.ok) throw new Error(data.error || 'Research search failed.');
      setAnswer(data.answer || 'No answer returned. Try refining the question.');
      setSources(Array.isArray(data.sources) ? data.sources.filter(s => s && typeof s.url === 'string' && typeof s.title === 'string' && safeUrl(s.url)) : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach the ChatGPT research service.');
    } finally { setLoading(false); }
  }

  async function copyAnswer() {
    if (!answer) return;
    const citationText = sources.length ? '\n\nSources:\n' + sources.map(s => '- ' + s.title + ': ' + s.url).join('\n') : '';
    try { await navigator.clipboard.writeText(answer + citationText); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  }

  const field = 'w-full rounded-lg border border-[#8a6c4b]/50 bg-[#0d241b] px-3.5 py-2.5 text-sm text-[#f5f1e8] placeholder-[#8f897e] focus:border-amber-400 focus:outline-none';
  return (
    <section className="expedition-panel space-y-5 rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#8a6c4b]/30 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-amber-400" /><h2 className="text-lg font-semibold text-[#f5f1e8] sm:text-xl">ChatGPT Research Search</h2></div>
          <p className="max-w-2xl text-xs leading-relaxed text-[#d6cfc2] sm:text-sm">Web-assisted academic synthesis with source links and evidence-aware framing for archaeology, paleoanthropology, ethnobotany, food chemistry, and South Asian textual studies.</p>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-950/70 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300"><ShieldCheck className="h-3.5 w-3.5" />Server-side API proxy</div>
      </div>
      <div className="space-y-2">
        <p className="text-[11px] font-semibold tracking-wider text-amber-300 uppercase">Research starters</p>
        <div className="flex flex-wrap gap-2">{STARTERS.map(item => <button key={item} type="button" onClick={() => setQuery(item)} className="cursor-pointer rounded-lg border border-[#8a6c4b]/40 bg-[#0d2219]/80 px-3 py-1.5 text-left text-xs text-[#d6cfc2] hover:border-amber-400/70 hover:text-amber-200">{item}</button>)}</div>
      </div>
      <form onSubmit={search} className="space-y-3">
        <label className="block space-y-1.5 text-xs font-medium text-[#d6cfc2]"><span>Research question</span><textarea rows={3} maxLength={1500} value={query} onChange={e => setQuery(e.target.value)} placeholder="Ask a question and receive a web-assisted research synthesis…" className={field} /></label>
        <div className="flex flex-wrap items-center gap-2.5">
          <select aria-label="Answer language" value={language} onChange={e => setLanguage(e.target.value as 'English' | 'Hindi' | 'Odia')} className={field + ' !w-auto'}><option>English</option><option>Hindi</option><option>Odia</option></select>
          <button type="submit" disabled={loading} className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-br from-amber-600 to-amber-700 px-4 py-2.5 text-sm font-semibold text-amber-50 hover:from-amber-500 hover:to-amber-600 disabled:opacity-60">{loading ? <><Loader2 className="h-4 w-4 animate-spin" />Searching…</> : <><Search className="h-4 w-4" />Search with ChatGPT</>}</button>
          <a href={chatgptLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/45 bg-amber-950/50 px-3.5 py-2.5 text-xs font-semibold text-amber-200 hover:border-amber-400">Open in ChatGPT <ExternalLink className="h-3.5 w-3.5" /></a>
        </div>
      </form>
      <div aria-live="polite" className="space-y-4 text-sm">
        {error && <div role="alert" className="rounded-lg border border-amber-500/40 bg-amber-950/45 px-4 py-3 text-xs leading-relaxed text-amber-200 sm:text-sm">{error}</div>}
        {answer && <div className="space-y-3 rounded-lg border border-[#8a6c4b]/35 bg-[#0b1f17]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#8a6c4b]/25 pb-2.5"><span className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">ChatGPT web research synthesis · {language}</span><button type="button" onClick={copyAnswer} className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#8a6c4b]/40 bg-[#0d241b] px-2.5 py-1 text-[11px] text-[#d6cfc2] hover:border-amber-400">{copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}{copied ? 'Copied' : 'Copy'}</button></div>
          <div className="whitespace-pre-wrap text-sm leading-7 text-[#e8e0d2]">{answer}</div>
          {sources.length > 0 && <div className="space-y-2 border-t border-[#8a6c4b]/25 pt-3"><h3 className="text-xs font-semibold tracking-wider text-amber-300 uppercase">Retrieved sources</h3><ol className="space-y-1.5">{sources.map((source, index) => <li key={source.url} className="text-xs leading-relaxed text-[#d6cfc2]"><span className="mr-2 font-mono-num text-amber-300">{index + 1}.</span><a href={source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-emerald-500/50 underline-offset-2 hover:text-amber-200">{source.title}</a></li>)}</ol></div>}
          <p className="border-t border-[#8a6c4b]/25 pt-3 text-[11px] leading-relaxed text-[#a8a296]">Evidence labels are guidance, not independent peer review. Verify primary literature, archaeological context, and database identifiers before citing. This workstation is not a medical or dietary decision tool.</p>
        </div>}
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-950/25 px-3 py-2 text-[11px] text-emerald-200"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />Research channel ready · API key remains server-side</div>
    </section>
  );
}
