import { useEffect, useState } from 'react';
import {
  BrainCircuit, ChevronLeft, ChevronRight, Dna, FlaskConical,
  Landmark, Microscope, Pause, Play, Search, Sparkles, Trees,
} from 'lucide-react';

const chapters = [
  {
    eyebrow: 'CHAPTER 01 · THE ORIGIN',
    title: 'Ancient Knowledge',
    subtitle: 'Begin with manuscripts, traditional knowledge systems and questions worth investigating.',
    detail: 'Read the past with curiosity. Keep cultural context, provenance and interpretation visible.',
    icon: Landmark,
    accent: 'from-amber-500/30 via-orange-900/20 to-transparent',
    label: 'Explore the archive',
  },
  {
    eyebrow: 'CHAPTER 02 · THE RECORD',
    title: 'Archaeological Evidence',
    subtitle: 'Move from stories to artefacts, fossils, sites and material traces.',
    detail: 'Separate excavated evidence from interpretation, analogy and open hypotheses.',
    icon: Microscope,
    accent: 'from-orange-500/25 via-stone-800/20 to-transparent',
    label: 'Inspect the evidence',
  },
  {
    eyebrow: 'CHAPTER 03 · THE MECHANISM',
    title: 'Biochemical Analysis',
    subtitle: 'Explore plants, molecules, processing methods and biological mechanisms.',
    detail: 'Connect chemistry and biology while making uncertainty and missing measurements explicit.',
    icon: FlaskConical,
    accent: 'from-emerald-500/25 via-teal-900/20 to-transparent',
    label: 'Analyse the mechanisms',
  },
  {
    eyebrow: 'CHAPTER 04 · THE INTELLIGENCE',
    title: 'Multi-AI Research',
    subtitle: 'Bring research assistants and structured evidence workflows into one workspace.',
    detail: 'Use AI to discover and organise sources—not to replace primary evidence or expert review.',
    icon: BrainCircuit,
    accent: 'from-sky-500/25 via-blue-950/20 to-transparent',
    label: 'Search with ChatGPT',
  },
  {
    eyebrow: 'CHAPTER 05 · THE HORIZON',
    title: 'Scientific Discovery',
    subtitle: 'Turn interdisciplinary questions into transparent, testable research pathways.',
    detail: 'Ancient knowledge meets modern methods through careful comparison and verification.',
    icon: Dna,
    accent: 'from-cyan-500/25 via-emerald-950/20 to-transparent',
    label: 'Explore the workstation',
  },
];

export function CadenceCinematicIntro() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const chapter = chapters[active];
  const Icon = chapter.icon;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % chapters.length), 5200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const move = (step: number) => setActive((value) => (value + step + chapters.length) % chapters.length);

  return (
    <section className="overflow-hidden rounded-2xl border border-amber-500/30 bg-[#07131b] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
      <style>{`
        @keyframes cadence-glow { 0%,100% { opacity:.35; transform:scale(.96) } 50% { opacity:.8; transform:scale(1.04) } }
        @keyframes cadence-travel { 0% { transform:translateX(-12%); opacity:0 } 15%,85% { opacity:1 } 100% { transform:translateX(112%); opacity:0 } }
        @keyframes cadence-rise { from { opacity:0; transform:translateY(14px) } to { opacity:1; transform:translateY(0) } }
        .cadence-glow { animation:cadence-glow 5s ease-in-out infinite }
        .cadence-travel { animation:cadence-travel 4.6s ease-in-out infinite }
        .cadence-rise { animation:cadence-rise .65s ease-out both }
        @media (prefers-reduced-motion:reduce) { .cadence-glow,.cadence-travel,.cadence-rise { animation:none!important } }
      `}</style>
      <div className="relative min-h-[440px] overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(20,100,115,.28),transparent_48%),linear-gradient(135deg,#08151b,#0c211e_52%,#101a29)] px-5 py-7 sm:px-9 sm:py-9">
        <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${chapter.accent}`} />
        <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-cyan-300/10 cadence-glow" />
        <div className="pointer-events-none absolute right-8 top-10 h-56 w-56 rounded-full border border-amber-300/15 cadence-glow" />
        <div className="pointer-events-none absolute left-0 right-0 top-[48%] h-px overflow-hidden bg-white/10"><div className="cadence-travel h-full w-1/4 bg-gradient-to-r from-transparent via-amber-300 to-transparent" /></div>
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[.24em] text-emerald-300"><Trees className="h-4 w-4" /> CADENCE · CINEMATIC INTRODUCTION</div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3 py-1 text-[10px] tracking-wider text-emerald-200">5-STAGE RESEARCH JOURNEY</span>
        </div>
        <div className="relative z-10 grid min-h-[290px] items-center gap-8 py-10 md:grid-cols-[1.1fr_.9fr]">
          <div key={active} className="cadence-rise">
            <p className="mb-3 text-[11px] font-bold tracking-[.22em] text-amber-300">{chapter.eyebrow}</p>
            <h2 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-[#fff9ed] sm:text-5xl">{chapter.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{chapter.subtitle}</p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-400">{chapter.detail}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-300/30 bg-amber-950/35 px-4 py-2.5 text-xs font-semibold text-amber-100"><Sparkles className="h-4 w-4 text-amber-300" /> {chapter.label}</div>
          </div>
          <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center">
            <div className="absolute inset-3 rounded-full border border-cyan-200/15" />
            <div className="absolute inset-9 rounded-full border border-amber-200/20" />
            <div className="absolute inset-[4.2rem] rounded-full border border-dashed border-cyan-200/25" />
            <div className="absolute inset-0 rounded-full bg-cyan-300/5 blur-2xl cadence-glow" />
            <div key={active} className="cadence-rise relative flex h-36 w-36 items-center justify-center rounded-[2rem] border border-amber-200/35 bg-gradient-to-br from-[#153a3b] to-[#101a2b] shadow-[0_0_55px_rgba(39,190,190,.16)]">
              <Icon className="h-16 w-16 text-amber-200" strokeWidth={1.15} />
            </div>
            <span className="absolute left-3 top-16 rounded-full border border-emerald-300/25 bg-[#0b2625] p-2.5 text-emerald-200"><Trees className="h-5 w-5" /></span>
            <span className="absolute right-2 top-14 rounded-full border border-sky-300/25 bg-[#0c2030] p-2.5 text-sky-200"><Search className="h-5 w-5" /></span>
            <span className="absolute bottom-5 left-14 rounded-full border border-amber-300/25 bg-[#2a2118] p-2.5 text-amber-200"><Sparkles className="h-5 w-5" /></span>
          </div>
        </div>
        <div className="relative z-10 border-t border-white/10 pt-5">
          <div className="mb-4 grid grid-cols-5 gap-2">
            {chapters.map((item, index) => {
              const StageIcon = item.icon;
              return <button key={item.title} type="button" onClick={() => setActive(index)} aria-label={`Show chapter ${index + 1}: ${item.title}`} aria-pressed={active === index} className={`group flex min-w-0 flex-col items-center gap-2 rounded-lg px-1 py-2 text-center transition-colors ${active === index ? 'bg-amber-400/10 text-amber-200' : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}`}>
                <StageIcon className="h-4 w-4" />
                <span className="hidden text-[10px] font-semibold sm:block">{item.title}</span>
                <span className="text-[10px] sm:hidden">{String(index + 1).padStart(2,'0')}</span>
                <span className={`h-0.5 w-full rounded-full ${active === index ? 'bg-amber-300' : 'bg-white/10'}`} />
              </button>;
            })}
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-num text-[11px] text-slate-400">CHAPTER {String(active + 1).padStart(2,'0')} / 05</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Previous chapter" className="rounded-lg border border-white/15 p-2 text-slate-200 hover:border-amber-300/50"><ChevronLeft className="h-4 w-4" /></button>
              <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause cinematic sequence' : 'Play cinematic sequence'} className="inline-flex items-center gap-2 rounded-lg border border-amber-300/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-100 hover:bg-amber-500/20">{playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{playing ? 'Pause' : 'Play'}</button>
              <button type="button" onClick={() => move(1)} aria-label="Next chapter" className="rounded-lg border border-white/15 p-2 text-slate-200 hover:border-amber-300/50"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-500/20 bg-[#091a19] px-5 py-4 sm:px-9">
        <p className="text-xs leading-relaxed text-slate-400">Ancient Knowledge <span className="text-amber-300">→</span> Archaeological Evidence <span className="text-amber-300">→</span> Biochemical Analysis <span className="text-amber-300">→</span> Multi-AI Research <span className="text-amber-300">→</span> Scientific Discovery</p>
        <span className="text-[10px] font-semibold tracking-wider text-emerald-300">EXPLORE · ANALYSE · DISCOVER</span>
      </div>
    </section>
  );
}
