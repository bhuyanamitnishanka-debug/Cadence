import React from 'react';
import { ArrowRight, Compass, Mountain, Trees, Waves } from 'lucide-react';

interface MigrationHeaderBannerProps {
  onSelectCorridorNode?: (topicKeyword: string) => void;
}

const CORRIDOR_NODES = [
  {
    era: '~12.5 – 8.5 Mya · Miocene',
    place: 'Shivalik Hills, India',
    species: 'Sivapithecus & Ramapithecus',
    biome: 'Monsoon forest & river terraces',
    keyword: 'sivapithecus',
    cardClass:
      'border-amber-500/45 bg-amber-950/35 hover:border-amber-400/80 hover:bg-amber-950/55',
    eraClass: 'text-amber-300',
  },
  {
    era: '~300 – 70 kya · Pleistocene',
    place: 'East African Rift Valley',
    species: 'Early Homo sapiens & Out-of-Africa',
    biome: 'Savanna, jungle canopy & rift lakes',
    keyword: 'fire',
    cardClass:
      'border-emerald-500/45 bg-emerald-950/35 hover:border-emerald-400/80 hover:bg-emerald-950/55',
    eraClass: 'text-emerald-300',
  },
  {
    era: '~300 – 30 kya · Pleistocene',
    place: 'Narmada Valley & Bhimbetka',
    species: 'Narmada Human & Rock-Shelter Clans',
    biome: 'Waterfalls, sandstone caves & forest',
    keyword: 'narmada',
    cardClass:
      'border-teal-400/45 bg-teal-950/35 hover:border-teal-300/80 hover:bg-teal-950/55',
    eraClass: 'text-teal-300',
  },
  {
    era: '~57 kya · Mousterian',
    place: 'Les Pradelles & El Sidrón',
    species: 'Neanderthal Bio-Gastronomy',
    biome: 'Limestone caves & steppe-forest',
    keyword: 'marrow',
    cardClass:
      'border-orange-400/45 bg-orange-950/35 hover:border-orange-300/80 hover:bg-orange-950/55',
    eraClass: 'text-orange-300',
  },
];

export const MigrationHeaderBanner: React.FC<MigrationHeaderBannerProps> = ({
  onSelectCorridorNode,
}) => {
  return (
    <section
      aria-label="Evolutionary migration corridor"
      className="relative overflow-hidden rounded-xl border border-[#8a6c4b]/45 bg-gradient-to-br from-[#092218]/95 via-[#12373a]/90 to-[#2e1d12]/95 p-5 sm:p-6"
    >
      {/* Top Expedition Line */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Evolutionary &amp; Bio-Gastronomy Corridor</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-200/85">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Trees className="h-3.5 w-3.5" aria-hidden="true" />
            Jungle canopy
          </span>
          <span aria-hidden="true" className="text-[#8a6c4b]">·</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Waves className="h-3.5 w-3.5" aria-hidden="true" />
            River basins
          </span>
          <span aria-hidden="true" className="text-[#8a6c4b]">·</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
            Caves &amp; hills
          </span>
        </div>
      </div>

      {/* Main Banner Headline */}
      <h1 className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-[#f5f1e8]">
        Paleo-Ayurveda &amp; Hominin Bio-Gastronomy Explorer
      </h1>
      <p className="mt-1.5 max-w-4xl text-sm leading-relaxed text-[#d6cfc2]">
        Tracing dietary chemistry, tough-object foraging, and botanical food processing from Miocene Shivalik hominoids (<span className="font-medium text-amber-300">Sivapithecus &amp; Ramapithecus</span>) and Out-of-Africa corridors to <span className="font-medium text-teal-200">Narmada Valley</span> and classical <span className="font-medium text-emerald-300">Charaka Saṃhitā</span> literature.
      </p>

      {/* Interactive 4-Node Corridor Timeline */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {CORRIDOR_NODES.map((node) => (
          <button
            key={node.keyword}
            type="button"
            onClick={() => onSelectCorridorNode?.(node.keyword)}
            className={`group cursor-pointer rounded-lg border p-3.5 text-left transition-colors duration-150 ${node.cardClass}`}
          >
            <div className={`mb-1 flex items-center justify-between gap-2 font-mono-num text-[11px] ${node.eraClass}`}>
              <span className="truncate">{node.era}</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
            <p className="text-sm font-semibold text-[#f5f1e8]">{node.species}</p>
            <p className="mt-0.5 text-xs text-[#d6cfc2]">{node.place}</p>
            <p className="mt-1 text-[11px] text-[#b8b2a6]">{node.biome}</p>
          </button>
        ))}
      </div>
    </section>
  );
};
