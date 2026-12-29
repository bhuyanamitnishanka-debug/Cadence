import {
  PointerEvent as ReactPointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Info,
  Microscope,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ShieldAlert,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

type ConfidenceLevel = 'Established' | 'Emerging' | 'Hypothesis';
type SpeciesShape = 'rod' | 'bifid' | 'coccus' | 'penicillium';

interface OrganellePart {
  id: string;
  name: string;
  color: string;
  layerKey: 'shell' | 'membrane' | 'interior' | 'specialty';
  role: string;
  pathway: string;
  confidence: ConfidenceLevel;
  evidenceNote: string;
}

interface MicrobeSpecies {
  id: string;
  name: string;
  commonLabel: string;
  morphology: string;
  classification: string;
  approximateSize: string;
  shape: SpeciesShape;
  siteLink: string;
  ayurvedaContext: string;
  metabolites: string[];
  overallConfidence: ConfidenceLevel;
  referenceSummary: string;
  organelles: OrganellePart[];
}

interface ParticlePoint {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  layerKey: OrganellePart['layerKey'];
}

const MICROBE_SPECIES: MicrobeSpecies[] = [
  {
    id: 'lactobacillus-acidophilus',
    name: 'Lactobacillus acidophilus',
    commonLabel: 'Acidophilic lactic acid bacillus',
    morphology: 'Gram-positive rod (bacillus)',
    classification: 'Firmicutes · Facultative anaerobe',
    approximateSize: '0.6–0.9 × 1.5–6.0 μm',
    shape: 'rod',
    siteLink: 'Narmada Valley & South Asian fermented dairy/tuber traditions',
    ayurvedaContext:
      'Classical Sandhāna Kalpana, Takra (churned buttermilk), and mildly acidic fermented starches where organic acid accumulation stabilizes shelf life and modifies mineral solubility.',
    metabolites: [
      'L- & D-Lactic acid',
      'Hydrogen peroxide (H₂O₂)',
      'Bacteriocins (acidophilin)',
      'Short-chain peptide fragments',
    ],
    overallConfidence: 'Established',
    referenceSummary:
      'Well-characterized lactic acid bacterium across fermented food microbiology; links to specific prehistoric South Asian hearths remain comparative analogies rather than direct paleogenomic recovery.',
    organelles: [
      {
        id: 'la-wall',
        name: 'Peptidoglycan Cell Wall',
        color: '#f59e0b',
        layerKey: 'shell',
        role: 'Thick multi-layered Gram-positive mesh with teichoic acids that confers osmotic stability under acidic fermentation regimes (pH 3.8–4.6).',
        pathway:
          'UDP-MurNAc-pentapeptide cross-linking provides structural rigidity during prolonged organic acid exposure.',
        confidence: 'Established',
        evidenceNote:
          'Confirmed by electron microscopy, cell-wall composition assays, and comparative genomics.',
      },
      {
        id: 'la-membrane',
        name: 'Cytoplasmic Membrane & Proton Pump',
        color: '#34d399',
        layerKey: 'membrane',
        role: 'Lipid bilayer housing F₀F₁-ATPase proton pumps that maintain near-neutral intracellular pH while exporting lactate.',
        pathway:
          'Homofermentative Embden–Meyerhof–Parnas (EMP) glycolysis converts hexoses primarily into lactic acid while regenerating NAD⁺.',
        confidence: 'Established',
        evidenceNote:
          'Documented across Lactobacillus reference genomes and kinetic fermentation studies.',
      },
      {
        id: 'la-nucleoid',
        name: 'Nucleoid Region',
        color: '#60a5fa',
        layerKey: 'interior',
        role: 'Compact circular chromosomal DNA (~2.0 Mbp) coordinating carbohydrate transport operons and bile-acid tolerance genes.',
        pathway:
          'Phosphotransferase system (PTS) and lactose permease (LacS) transcription enables rapid adaptation to milk and plant oligosaccharides.',
        confidence: 'Established',
        evidenceNote:
          'Complete sequenced reference genomes (e.g., NCFM) document core metabolic operons.',
      },
      {
        id: 'la-slayer',
        name: 'S-Layer Surface Proteins',
        color: '#fbbf24',
        layerKey: 'specialty',
        role: 'Crystalline outer protein lattice hypothesized to mediate mucosal adhesion and competitive exclusion along epithelial surfaces.',
        pathway:
          'Surface-exposed SlpA interacts with host pattern-recognition receptors in vitro; physiological relevance in ancient diets remains indirect.',
        confidence: 'Emerging',
        evidenceNote:
          'Strong in vitro and animal data; human dietary outcomes depend heavily on strain specificity and matrix.',
      },
    ],
  },
  {
    id: 'bifidobacterium-longum',
    name: 'Bifidobacterium longum',
    commonLabel: 'Y-shaped bifid gut commensal',
    morphology: 'Pleomorphic branched rod (Y/V-shape)',
    classification: 'Actinomycetota · Obligate anaerobe',
    approximateSize: '0.5–1.0 × 2.0–8.0 μm',
    shape: 'bifid',
    siteLink: 'Bhimbetka raw honey oligosaccharides & resistant-starch tubers',
    ayurvedaContext:
      'Analogous to sweet/prebiotic substrates (Madhura dravya) and cooled cooked starches (RS3) that resist upper-gut digestion and reach colonic anaerobes.',
    metabolites: [
      'Acetate',
      'Lactate',
      'Formate',
      'Indole-3-lactic acid (ILA)',
    ],
    overallConfidence: 'Emerging',
    referenceSummary:
      'Core human colonic commensal with strong biochemical characterization of the bifid shunt; evolutionary links to Palaeolithic honey/tuber foraging are grounded in modern hunter-gatherer microbiome comparisons.',
    organelles: [
      {
        id: 'bl-wall',
        name: 'Arabinogalactan-Rich Cell Envelope',
        color: '#d97706',
        layerKey: 'shell',
        role: 'Thick Gram-positive cell wall reinforced with exopolysaccharide (EPS) polymers that shield cells from bile salts and gastric acidity.',
        pathway:
          'Capsular EPS biosynthesis utilizes UDP-glucose and UDP-galactose precursors to modulate local biofilm architecture.',
        confidence: 'Established',
        evidenceNote:
          'Structurally characterized across infant and adult B. longum subspecies.',
      },
      {
        id: 'bl-membrane',
        name: 'Oligosaccharide ABC Transporters',
        color: '#10b981',
        layerKey: 'membrane',
        role: 'Specialized membrane transport complexes that import plant arabinoxylans, fructooligosaccharides, and host-derived glycans.',
        pathway:
          'Internalized oligosaccharides enter the fructose-6-phosphate phosphoketolase ("bifid shunt"), yielding roughly 3:2 acetate to lactate.',
        confidence: 'Established',
        evidenceNote:
          'Signature metabolic pathway confirmed by enzyme kinetics and 13C-labeling studies.',
      },
      {
        id: 'bl-nucleoid',
        name: 'High-GC Chromosomal Nucleoid',
        color: '#38bdf8',
        layerKey: 'interior',
        role: 'Compact ~2.3 Mbp genome enriched (~8% of genes) in glycoside hydrolases tuned to complex plant hemicelluloses and mucin glycans.',
        pathway:
          'Regulates cross-feeding networks that supply acetate to butyrate-producing Firmicutes such as Roseburia and Faecalibacterium.',
        confidence: 'Established',
        evidenceNote:
          'Verified via comparative pan-genomics across human populations.',
      },
      {
        id: 'bl-pili',
        name: 'Sortase-Dependent Pili / Tad Fibrils',
        color: '#facc15',
        layerKey: 'specialty',
        role: 'Filamentous appendages positioned along the forked tips that may assist biofilm anchoring and cross-talk with gut-brain signaling pathways.',
        pathway:
          'Putative indirect modulation of enteric serotonin and vagal signaling via acetate/ILA; direct causal proof in paleo-diets is absent.',
        confidence: 'Hypothesis',
        evidenceNote:
          'Mechanistically plausible hypothesis derived from colonization models; clinical translation remains preliminary.',
      },
    ],
  },
  {
    id: 'ruminococcus-albus',
    name: 'Ruminococcus albus',
    commonLabel: 'Cellulolytic fiber-degrading diplococcus',
    morphology: 'Spherical coccus / diplococcus',
    classification: 'Bacillota · Strict anaerobe',
    approximateSize: '0.8–2.0 μm diameter',
    shape: 'coccus',
    siteLink: 'Pre-fire herbivore chyme digestion & high-fiber tuber models',
    ayurvedaContext:
      'Provides comparative microbiological context for how high-cellulose plant matrices are depolymerized anaerobically—contrasting animal-mediated pre-digestion with thermal cooking.',
    metabolites: [
      'Acetate',
      'Ethanol',
      'Hydrogen gas (H₂)',
      'Carbon dioxide (CO₂)',
    ],
    overallConfidence: 'Emerging',
    referenceSummary:
      'Classic cellulolytic model bacterium studied primarily in ruminant ecosystems; human gut colonization relies on related Ruminococcus species rather than R. albus itself.',
    organelles: [
      {
        id: 'ra-wall',
        name: 'Diplococcus Cell Wall & Glycocalyx',
        color: '#eab308',
        layerKey: 'shell',
        role: 'Double-sphere cell envelope coated with an anionic glycocalyx that helps cells adhere tightly to crystalline cellulose fibers.',
        pathway:
          'Physical adhesion creates micro-zones concentrating hydrolytic enzymes directly on insoluble plant cell walls.',
        confidence: 'Established',
        evidenceNote:
          'Visualized directly on plant cellulose substrates via scanning electron microscopy.',
      },
      {
        id: 'ra-membrane',
        name: 'Cytoplasmic Membrane & Electron Transport',
        color: '#2dd4bf',
        layerKey: 'membrane',
        role: 'Maintains anaerobic redox balance using hydrogenases and ferredoxin-linked electron carriers.',
        pathway:
          'Mixed-acid fermentation breaks cellobiose into pyruvate, producing acetate, ethanol, H₂, and CO₂ without oxygen.',
        confidence: 'Established',
        evidenceNote:
          'Stoichiometry established in classic chemostat and anaerobic culture studies.',
      },
      {
        id: 'ra-nucleoid',
        name: 'Cellulase-Encoding Nucleoid',
        color: '#818cf8',
        layerKey: 'interior',
        role: 'Carries diverse carbohydrate-binding module (CBM37) and endoglucanase gene clusters specialized for hemicellulose and pectin.',
        pathway:
          'Coordinate expression is triggered by soluble cellodextrins cleaved from dietary plant fiber.',
        confidence: 'Established',
        evidenceNote:
          'Confirmed through transcriptomic profiling on cellulose versus cellobiose media.',
      },
      {
        id: 'ra-cellulosome',
        name: 'Surface Cellulosome-Like Complexes',
        color: '#fb923c',
        layerKey: 'specialty',
        role: 'External multi-enzyme protuberances that tether cellulases around the diplococcus perimeter for rapid fiber saccharification.',
        pathway:
          'Hypothesis links early hominin consumption of herbivore chyme to supplemental fiber breakdown prior to habitual controlled fire.',
        confidence: 'Hypothesis',
        evidenceNote:
          'Enzyme complexes are established in ruminants; prehistoric human chyme-consumption benefits remain interpretive hypotheses.',
      },
    ],
  },
  {
    id: 'penicillium-chrysogenum',
    name: 'Penicillium chrysogenum',
    commonLabel: 'Filamentous mold & conidiophore',
    morphology: 'Branching septate hypha + radiating spore chain',
    classification: 'Ascomycota · Saprotrophic fungus',
    approximateSize: 'Hypha 2.5–4.0 μm wide · Conidia ~3 μm',
    shape: 'penicillium',
    siteLink: 'El Sidrón Cave Neanderthal dental calculus (~49,000 BP)',
    ayurvedaContext:
      'Illustrates the thin boundary between environmental fungal colonization, decaying vegetation, and deliberate medicinal foraging examined in paleomicrobiology.',
    metabolites: [
      'Penicillin G/V (β-lactam scaffold)',
      'Chrysogine',
      'Roquefortine C',
      'Extracellular organic acids',
    ],
    overallConfidence: 'Emerging',
    referenceSummary:
      'Fungal DNA matching Penicillium was reported in dental calculus from an El Sidrón Neanderthal individual with a dental abscess (Weyrich et al., 2017); whether consumption was intentional self-medication or incidental ingestion remains actively debated.',
    organelles: [
      {
        id: 'pc-wall',
        name: 'Chitin–Glucan Hyphal Wall',
        color: '#d4a373',
        layerKey: 'shell',
        role: 'Rigid eukaryotic cell wall composed of chitin, β-1,3-glucan, and β-1,6-glucan shielding the branching mycelium and upright stalk.',
        pathway:
          'Hyphal tip elongation is driven by chitin synthase vesicles coordinated by the Spitzenkörper.',
        confidence: 'Established',
        evidenceNote:
          'Core fungal cell wall chemistry established across Ascomycota reference studies.',
      },
      {
        id: 'pc-membrane',
        name: 'Ergosterol Plasma Membrane & Septa',
        color: '#34d399',
        layerKey: 'membrane',
        role: 'Ergosterol-stabilized membrane lining segmented hyphae; perforated septa allow regulated cytoplasmic streaming between compartments.',
        pathway:
          'Transports amino acid precursors (L-α-aminoadipic acid, L-cysteine, L-valine) into non-ribosomal peptide synthetase complexes.',
        confidence: 'Established',
        evidenceNote:
          'Confirmed through fungal genetics and industrial fermentation biochemistry.',
      },
      {
        id: 'pc-nucleoid',
        name: 'Eukaryotic Nuclei & Biosynthetic Cluster',
        color: '#60a5fa',
        layerKey: 'interior',
        role: 'True membrane-bound nuclei distributed along septate hyphae containing the three-gene pcbAB–pcbC–penDE penicillin cluster.',
        pathway:
          'ACV synthetase condenses three amino acids into δ-(L-α-aminoadipyl)-L-cysteinyl-D-valine, cyclized to isopenicillin N.',
        confidence: 'Established',
        evidenceNote:
          'Penicillin biosynthetic pathway fully elucidated in modern laboratory strains.',
      },
      {
        id: 'pc-conidia',
        name: 'Phialides & Conidiospore Brush',
        color: '#fde047',
        layerKey: 'specialty',
        role: 'Distinctive brush-like ("penicillus") radiating chains of hydrophobic asexual spores adapted for airborne dispersal and survival on damp bark.',
        pathway:
          'El Sidrón calculus DNA detects trace fungal presence alongside poplar bark (salicylic acid), supporting—but not proving—targeted use.',
        confidence: 'Hypothesis',
        evidenceNote:
          'Presence of DNA is published; intentional antibiotic dosing by Neanderthals cannot be conclusively proven from calculus alone.',
      },
    ],
  },
];

function deterministicRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function generateMorphologyPoints(species: MicrobeSpecies): ParticlePoint[] {
  const points: ParticlePoint[] = [];
  const wallColor = species.organelles.find((o) => o.layerKey === 'shell')?.color ?? '#f59e0b';
  const memColor = species.organelles.find((o) => o.layerKey === 'membrane')?.color ?? '#34d399';
  const nucColor = species.organelles.find((o) => o.layerKey === 'interior')?.color ?? '#60a5fa';
  const specColor = species.organelles.find((o) => o.layerKey === 'specialty')?.color ?? '#fde047';

  let seed = 1;
  const rnd = () => deterministicRand(seed++);

  if (species.shape === 'rod') {
    const length = 152;
    const radius = 38;
    for (let i = 0; i < 420; i++) {
      const t = (rnd() - 0.5) * 2;
      const theta = rnd() * Math.PI * 2;
      let px = t * (length / 2);
      let r = radius;
      if (Math.abs(px) > length / 2 - radius) {
        const capX = Math.abs(px) - (length / 2 - radius);
        r = Math.sqrt(Math.max(0, radius * radius - capX * capX));
      }
      const py = Math.cos(theta) * r;
      const pz = Math.sin(theta) * r;
      points.push({ x: px, y: py, z: pz, color: wallColor, size: 2.1, layerKey: 'shell' });
    }
    for (let i = 0; i < 200; i++) {
      const t = (rnd() - 0.5) * 1.75;
      const theta = rnd() * Math.PI * 2;
      const px = t * (length / 2 - 10);
      const r = radius * 0.78;
      points.push({
        x: px,
        y: Math.cos(theta) * r,
        z: Math.sin(theta) * r,
        color: memColor,
        size: 1.75,
        layerKey: 'membrane',
      });
    }
    for (let i = 0; i < 150; i++) {
      const t = (rnd() - 0.5) * 2;
      const spiral = t * Math.PI * 4.5;
      points.push({
        x: t * 50,
        y: Math.cos(spiral) * 13 + (rnd() - 0.5) * 5,
        z: Math.sin(spiral) * 13 + (rnd() - 0.5) * 5,
        color: nucColor,
        size: 2.2,
        layerKey: 'interior',
      });
    }
    // Outer S-layer crystalline lattice halo
    for (let i = 0; i < 120; i++) {
      const t = (rnd() - 0.5) * 1.85;
      const theta = rnd() * Math.PI * 2;
      const px = t * (length / 2);
      let r = radius + 6;
      if (Math.abs(px) > length / 2 - radius) {
        const capX = Math.abs(px) - (length / 2 - radius);
        r = Math.sqrt(Math.max(0, radius * radius - capX * capX)) + 6;
      }
      points.push({
        x: px,
        y: Math.cos(theta) * r,
        z: Math.sin(theta) * r,
        color: specColor,
        size: 1.5,
        layerKey: 'specialty',
      });
    }
  } else if (species.shape === 'bifid') {
    const branches = [
      { ax: -78, ay: 4, bx: 6, by: 4 },
      { ax: 6, ay: 4, bx: 70, by: -48 },
      { ax: 6, ay: 4, bx: 70, by: 54 },
    ];
    branches.forEach((b) => {
      for (let i = 0; i < 185; i++) {
        const u = rnd();
        const cx = b.ax + (b.bx - b.ax) * u;
        const cy = b.ay + (b.by - b.ay) * u;
        const ang = rnd() * Math.PI * 2;
        const r = 19 + rnd() * 5;
        points.push({
          x: cx + (rnd() - 0.5) * 6,
          y: cy + Math.cos(ang) * r,
          z: Math.sin(ang) * r,
          color: wallColor,
          size: 2.0,
          layerKey: 'shell',
        });
      }
      for (let i = 0; i < 80; i++) {
        const u = 0.08 + rnd() * 0.84;
        const cx = b.ax + (b.bx - b.ax) * u;
        const cy = b.ay + (b.by - b.ay) * u;
        const ang = rnd() * Math.PI * 2;
        const r = 13;
        points.push({
          x: cx,
          y: cy + Math.cos(ang) * r,
          z: Math.sin(ang) * r,
          color: memColor,
          size: 1.65,
          layerKey: 'membrane',
        });
      }
    });
    for (let i = 0; i < 130; i++) {
      const b = branches[i % 3];
      const u = 0.2 + rnd() * 0.6;
      points.push({
        x: b.ax + (b.bx - b.ax) * u + (rnd() - 0.5) * 6,
        y: b.ay + (b.by - b.ay) * u + (rnd() - 0.5) * 6,
        z: (rnd() - 0.5) * 8,
        color: nucColor,
        size: 2.1,
        layerKey: 'interior',
      });
    }
    // Pili fibrils radiating from forked tips
    const tips = [
      { x: 70, y: -48, dx: 0.7, dy: -0.7 },
      { x: 70, y: 54, dx: 0.7, dy: 0.7 },
      { x: -78, y: 4, dx: -1, dy: 0 },
    ];
    tips.forEach((tip) => {
      for (let f = 0; f < 6; f++) {
        const spreadA = (f - 2.5) * 0.28;
        const spreadB = ((f % 2) - 0.5) * 0.4;
        for (let s = 1; s <= 7; s++) {
          points.push({
            x: tip.x + tip.dx * s * 4.5 + Math.cos(spreadA) * s * 1.4,
            y: tip.y + tip.dy * s * 4.5 + Math.sin(spreadA) * s * 3.2,
            z: Math.sin(spreadB) * s * 4.0,
            color: specColor,
            size: 1.5,
            layerKey: 'specialty',
          });
        }
      }
    });
  } else if (species.shape === 'coccus') {
    const centers = [-40, 40];
    centers.forEach((cx) => {
      for (let i = 0; i < 230; i++) {
        const phi = Math.acos(2 * rnd() - 1);
        const theta = rnd() * Math.PI * 2;
        const r = 42;
        points.push({
          x: cx + r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.sin(phi) * Math.sin(theta),
          z: r * Math.cos(phi),
          color: wallColor,
          size: 2.05,
          layerKey: 'shell',
        });
      }
      for (let i = 0; i < 100; i++) {
        const phi = Math.acos(2 * rnd() - 1);
        const theta = rnd() * Math.PI * 2;
        const r = 32;
        points.push({
          x: cx + r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.sin(phi) * Math.sin(theta),
          z: r * Math.cos(phi),
          color: memColor,
          size: 1.6,
          layerKey: 'membrane',
        });
      }
      for (let i = 0; i < 70; i++) {
        points.push({
          x: cx + (rnd() - 0.5) * 26,
          y: (rnd() - 0.5) * 26,
          z: (rnd() - 0.5) * 26,
          color: nucColor,
          size: 2.1,
          layerKey: 'interior',
        });
      }
      // Surface cellulosome-like protuberances
      for (let p = 0; p < 18; p++) {
        const phi = Math.acos(2 * rnd() - 1);
        const theta = rnd() * Math.PI * 2;
        for (let k = 0; k < 4; k++) {
          const r = 46 + k * 2.5;
          points.push({
            x: cx + r * Math.sin(phi) * Math.cos(theta),
            y: r * Math.sin(phi) * Math.sin(theta),
            z: r * Math.cos(phi),
            color: specColor,
            size: k === 3 ? 2.6 : 1.7,
            layerKey: 'specialty',
          });
        }
      }
    });
  } else {
    // Penicillium chrysogenum: upright septate hypha + radiating phialides & conidiospore chains
    for (let y = 96; y >= -8; y -= 3.2) {
      for (let a = 0; a < 10; a++) {
        const theta = (a / 10) * Math.PI * 2 + y * 0.05;
        const r = 10.5;
        points.push({
          x: Math.cos(theta) * r,
          y,
          z: Math.sin(theta) * r,
          color: wallColor,
          size: 2.0,
          layerKey: 'shell',
        });
      }
      // Inner ergosterol membrane & septa rings
      if (Math.abs(y % 28) < 3.3) {
        for (let a = 0; a < 12; a++) {
          const theta = (a / 12) * Math.PI * 2;
          points.push({
            x: Math.cos(theta) * 7.5,
            y,
            z: Math.sin(theta) * 7.5,
            color: memColor,
            size: 1.9,
            layerKey: 'membrane',
          });
        }
      }
      // Distributed eukaryotic nuclei along the stalk
      if (Math.abs((y + 14) % 28) < 3.3) {
        for (let k = 0; k < 6; k++) {
          points.push({
            x: (rnd() - 0.5) * 7,
            y: y + (rnd() - 0.5) * 5,
            z: (rnd() - 0.5) * 7,
            color: nucColor,
            size: 2.3,
            layerKey: 'interior',
          });
        }
      }
    }
    // Basal branching hyphal roots
    const roots = [-1, 1];
    roots.forEach((dir) => {
      for (let step = 0; step < 26; step++) {
        const rx = dir * step * 2.5;
        const ry = 94 + Math.sin(step * 0.25) * 6;
        const rz = dir * Math.cos(step * 0.2) * 14;
        for (let a = 0; a < 4; a++) {
          const ang = (a / 4) * Math.PI * 2;
          points.push({
            x: rx,
            y: ry + Math.cos(ang) * 5.5,
            z: rz + Math.sin(ang) * 5.5,
            color: a % 2 === 0 ? wallColor : memColor,
            size: 1.85,
            layerKey: a % 2 === 0 ? 'shell' : 'membrane',
          });
        }
      }
    });
    // Brush-like ("penicillus") radiating metulae/phialides & conidiospore chains
    const metulaeCount = 9;
    for (let m = 0; m < metulaeCount; m++) {
      const az = (m / metulaeCount) * Math.PI * 2;
      const spread = m === 0 ? 0.08 : 0.48 + (m % 2) * 0.14;
      const dx = Math.sin(spread) * Math.cos(az);
      const dy = -Math.cos(spread);
      const dz = Math.sin(spread) * Math.sin(az);

      // Metula & phialide neck
      for (let s = 1; s <= 11; s++) {
        const r = 3.2 * (1 - s * 0.04);
        points.push({
          x: dx * s * 3.8 + (rnd() - 0.5) * r,
          y: -8 + dy * s * 3.8,
          z: dz * s * 3.8 + (rnd() - 0.5) * r,
          color: s < 6 ? wallColor : memColor,
          size: 1.9,
          layerKey: s < 6 ? 'shell' : 'membrane',
        });
      }
      // Radiating conidiospore beads
      for (let bead = 0; bead < 6; bead++) {
        const dist = 46 + bead * 10.5;
        const bx = dx * dist;
        const by = -8 + dy * dist;
        const bz = dz * dist;
        for (let a = 0; a < 9; a++) {
          const phi = Math.acos(2 * rnd() - 1);
          const theta = rnd() * Math.PI * 2;
          const sr = 4.2;
          points.push({
            x: bx + sr * Math.sin(phi) * Math.cos(theta),
            y: by + sr * Math.sin(phi) * Math.sin(theta),
            z: bz + sr * Math.cos(phi),
            color: specColor,
            size: 2.0,
            layerKey: 'specialty',
          });
        }
      }
    }
  }

  return points;
}

function ConfidenceBadge({ level }: { level: ConfidenceLevel }) {
  if (level === 'Established') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-emerald-500/45 bg-emerald-950/75 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        <span>Established</span>
      </span>
    );
  }
  if (level === 'Emerging') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-amber-500/45 bg-amber-950/65 px-2 py-0.5 text-[11px] font-medium text-amber-200">
        <Info className="h-3 w-3" aria-hidden="true" />
        <span>Emerging</span>
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-sky-400/45 bg-sky-950/65 px-2 py-0.5 text-[11px] font-medium text-sky-200">
      <HelpCircle className="h-3 w-3" aria-hidden="true" />
      <span>Hypothesis</span>
    </span>
  );
}

export function Bacterial3DWorkspace() {
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>(MICROBE_SPECIES[0].id);
  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string>(
    MICROBE_SPECIES[0].organelles[0].id
  );
  const [autoRotate, setAutoRotate] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [zoom, setZoom] = useState<number>(1.08);
  const [isDragging, setIsDragging] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef({ x: 0.24, y: 0.45 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const species = useMemo(
    () => MICROBE_SPECIES.find((s) => s.id === selectedSpeciesId) ?? MICROBE_SPECIES[0],
    [selectedSpeciesId]
  );

  const activeOrganelle = useMemo(
    () =>
      species.organelles.find((o) => o.id === selectedOrganelleId) ?? species.organelles[0],
    [species, selectedOrganelleId]
  );

  const points = useMemo(() => generateMorphologyPoints(species), [species]);

  const handleSelectSpecies = (next: MicrobeSpecies) => {
    setSelectedSpeciesId(next.id);
    setSelectedOrganelleId(next.organelles[0].id);
  };

  const handleResetView = () => {
    rotRef.current = { x: 0.24, y: 0.45 };
    setZoom(1.08);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotRef.current.y += dx * 0.009;
    rotRef.current.x = Math.max(-1.45, Math.min(1.45, rotRef.current.x + dy * 0.009));
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = stageRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const highlightedLayer = activeOrganelle.layerKey;

    const renderFrame = () => {
      const width = container.clientWidth || 560;
      const height = container.clientHeight || 360;

      if (autoRotate && !dragRef.current.active) {
        rotRef.current.y += 0.0065;
      }

      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);
      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);

      ctx.clearRect(0, 0, width, height);

      // Subtle laboratory backdrop vignette
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        24,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.68
      );
      bg.addColorStop(0, 'rgba(20, 56, 42, 0.85)');
      bg.addColorStop(1, 'rgba(6, 15, 11, 0.98)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Faint polar microscope crosshair
      ctx.strokeStyle = 'rgba(138, 108, 75, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * 0.36, 0, Math.PI * 2);
      ctx.stroke();

      const scaleFactor = (Math.min(width, height) / 315) * zoom;
      const fov = 420;

      const projected = points.map((pt) => {
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.z * cosY + pt.x * sinY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX;

        const perspective = fov / (fov + z2);
        return {
          sx: width * 0.5 + x1 * scaleFactor * perspective,
          sy: height * 0.5 + y2 * scaleFactor * perspective,
          depth: z2,
          perspective,
          color: pt.color,
          size: pt.size,
          isHighlighted: pt.layerKey === highlightedLayer,
        };
      });

      projected.sort((a, b) => b.depth - a.depth);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depthAlpha = Math.max(0.18, Math.min(1, 0.68 - p.depth / 260));
        ctx.globalAlpha = p.isHighlighted ? Math.min(1, depthAlpha + 0.25) : depthAlpha * 0.42;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(
          p.sx,
          p.sy,
          Math.max(0.9, p.size * p.perspective * (p.isHighlighted ? 1.28 : 0.92)),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [points, autoRotate, zoom, activeOrganelle.layerKey]);

  return (
    <section className="expedition-panel space-y-6 rounded-xl p-5 sm:p-6">
      {/* Header & Species Selector */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#8a6c4b]/30 pb-4">
        <div className="space-y-1">
          <p className="text-xs text-[#d6cfc2]">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
              Comparative Microbiology Lab
            </span>
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            <span>4 interactive 3D models</span>
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            <span>Anatomy &amp; evidence grading</span>
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-[#f5f1e8] sm:text-2xl">
            <em className="font-semibold">{species.name}</em>
          </h2>
          <p className="text-xs text-[#b8b2a6]">
            {species.morphology}
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            {species.classification}
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            <span className="font-mono-num">{species.approximateSize}</span>
          </p>
        </div>

        <ConfidenceBadge level={species.overallConfidence} />
      </div>

      {/* Species Switcher Row */}
      <div
        role="group"
        aria-label="Select microbial species"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {MICROBE_SPECIES.map((item) => {
          const isActive = item.id === species.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectSpecies(item)}
              aria-pressed={isActive}
              className={`flex cursor-pointer flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                isActive
                  ? 'border-amber-400/80 bg-amber-600/20 text-[#f5f1e8]'
                  : 'border-[#8a6c4b]/30 bg-[#0b1f17]/75 text-[#d6cfc2] hover:border-amber-400/50 hover:text-[#f5f1e8]'
              }`}
            >
              <span className="text-xs font-semibold italic sm:text-sm">{item.name}</span>
              <span className="mt-0.5 text-[11px] text-[#a8a296]">{item.commonLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Two-Zone Interactive Sandbox: Left 3D Stage, Right Anatomy & Pathways */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Interactive 3D Canvas Viewport */}
        <div className="space-y-3 lg:col-span-7">
          <div
            ref={stageRef}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#8a6c4b]/40 bg-[#060f0b] sm:aspect-[16/11]"
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="img"
              aria-label={`Interactive 3D structural representation of ${species.name}. Highlighted structure: ${activeOrganelle.name}.`}
              className={`h-full w-full touch-none select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            />

            <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-start justify-between gap-2">
              <div className="rounded-md bg-black/55 px-2.5 py-1.5 backdrop-blur-sm">
                <p className="text-[11px] font-medium text-amber-200">
                  Highlighted: {activeOrganelle.name}
                </p>
              </div>
              <span className="font-mono-num rounded-md bg-black/55 px-2 py-1 text-[11px] text-[#d6cfc2] backdrop-blur-sm">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            <p className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-black/50 px-2.5 py-1 text-[11px] text-[#d6cfc2] backdrop-blur-sm">
              Drag to rotate · Select a structure to isolate its layer
            </p>
          </div>

          {/* Stage Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#8a6c4b]/30 bg-[#091812] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-pressed={autoRotate}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#8a6c4b]/45 bg-[#0d2219] px-3 text-xs font-semibold text-[#f5f1e8] transition-colors hover:border-amber-400"
              >
                {autoRotate ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    <span>Pause spin</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>Auto-rotate</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#8a6c4b]/45 bg-[#0d2219] px-3 text-xs font-semibold text-[#d6cfc2] transition-colors hover:border-amber-400 hover:text-[#f5f1e8]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset view</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#8a6c4b]/45 bg-[#0d2219] text-[#d6cfc2] hover:border-amber-400 hover:text-[#f5f1e8]"
              >
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <label htmlFor="microbe-zoom-slider" className="sr-only">
                Model zoom
              </label>
              <input
                id="microbe-zoom-slider"
                type="range"
                min={0.65}
                max={1.75}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="h-1.5 w-24 cursor-pointer accent-amber-500 sm:w-28"
              />
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#8a6c4b]/45 bg-[#0d2219] text-[#d6cfc2] hover:border-amber-400 hover:text-[#f5f1e8]"
              >
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Clickable Anatomy Layer Selector */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {species.organelles.map((org) => {
              const isSelected = org.id === activeOrganelle.id;
              return (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setSelectedOrganelleId(org.id)}
                  aria-pressed={isSelected}
                  className={`flex cursor-pointer items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-emerald-400/75 bg-emerald-950/60 text-[#f5f1e8]'
                      : 'border-[#8a6c4b]/30 bg-[#0b1f17]/75 text-[#d6cfc2] hover:border-amber-400/50'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: org.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate text-xs font-semibold">{org.name}</span>
                  </div>
                  <ConfidenceBadge level={org.confidence} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Anatomy Detail, Biochemical Pathway & Research Context */}
        <div className="space-y-4 lg:col-span-5">
          {/* Active Structure Inspector */}
          <div className="space-y-3 rounded-lg border border-[#8a6c4b]/35 bg-[#0b1f17]/90 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#8a6c4b]/25 pb-2.5">
              <div>
                <p className="text-[11px] font-medium tracking-wide text-amber-300 uppercase">
                  Selected anatomy
                </p>
                <h3 className="mt-0.5 text-sm font-semibold text-[#f5f1e8] sm:text-base">
                  {activeOrganelle.name}
                </h3>
              </div>
              <ConfidenceBadge level={activeOrganelle.confidence} />
            </div>

            <div className="space-y-2.5 text-xs leading-relaxed text-[#d6cfc2]">
              <div>
                <p className="font-semibold text-[#f5f1e8]">Structural role</p>
                <p className="mt-0.5">{activeOrganelle.role}</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Biochemical pathway</span>
                </p>
                <p className="mt-0.5">{activeOrganelle.pathway}</p>
              </div>
              <div className="rounded-md bg-[#091812] px-3 py-2 text-[11px] text-[#b8b2a6]">
                <strong className="text-[#d6cfc2]">Evidence basis:</strong>{' '}
                {activeOrganelle.evidenceNote}
              </div>
            </div>
          </div>

          {/* Bio-Gastronomy & Ayurvedic Context */}
          <div className="space-y-2.5 rounded-lg border border-[#8a6c4b]/35 bg-[#0d2219]/90 p-4 text-xs leading-relaxed text-[#d6cfc2]">
            <p className="text-[11px] font-medium tracking-wide text-amber-300 uppercase">
              Workstation research link
            </p>
            <p className="font-semibold text-[#f5f1e8]">{species.siteLink}</p>
            <p>{species.ayurvedaContext}</p>
            <p className="text-[11px] text-[#b8b2a6]">{species.referenceSummary}</p>
          </div>

          {/* Primary Metabolites */}
          <div className="space-y-2 rounded-lg border border-[#8a6c4b]/35 bg-[#0d2219]/90 p-4">
            <p className="text-[11px] font-medium tracking-wide text-amber-300 uppercase">
              Documented primary metabolites
            </p>
            <ul className="grid grid-cols-1 gap-1.5 text-xs text-[#f0ebe1] sm:grid-cols-2">
              {species.metabolites.map((met) => (
                <li
                  key={met}
                  className="rounded-md border border-[#8a6c4b]/25 bg-[#091812] px-2.5 py-1.5"
                >
                  {met}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Side-by-Side Species Comparison Table */}
      <div className="space-y-3 border-t border-[#8a6c4b]/30 pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#f5f1e8]">
            Side-by-Side Species Comparison
          </h3>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#a8a296]">
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            <span>Select any row to load its 3D model</span>
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#8a6c4b]/30">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead className="bg-[#091812] text-[11px] tracking-wide text-[#a8a296] uppercase">
              <tr>
                <th className="border-b border-[#8a6c4b]/25 px-3.5 py-2.5 font-medium">Species</th>
                <th className="border-b border-[#8a6c4b]/25 px-3.5 py-2.5 font-medium">Morphology</th>
                <th className="border-b border-[#8a6c4b]/25 px-3.5 py-2.5 font-medium">Key Metabolites</th>
                <th className="border-b border-[#8a6c4b]/25 px-3.5 py-2.5 font-medium">Research Context</th>
                <th className="border-b border-[#8a6c4b]/25 px-3.5 py-2.5 font-medium">Evidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8a6c4b]/20 bg-[#0b1f17]/75">
              {MICROBE_SPECIES.map((item) => {
                const isActive = item.id === species.id;
                return (
                  <tr
                    key={item.id}
                    onClick={() => handleSelectSpecies(item)}
                    className={`cursor-pointer transition-colors ${
                      isActive ? 'bg-amber-600/15' : 'hover:bg-emerald-950/55'
                    }`}
                  >
                    <td className="px-3.5 py-2.5 font-semibold text-[#f5f1e8] italic">
                      {item.name}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#d6cfc2]">{item.morphology}</td>
                    <td className="px-3.5 py-2.5 text-[#d6cfc2]">
                      {item.metabolites.slice(0, 2).join(', ')}
                    </td>
                    <td className="px-3.5 py-2.5 text-[#b8b2a6]">{item.siteLink}</td>
                    <td className="px-3.5 py-2.5">
                      <ConfidenceBadge level={item.overallConfidence} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Educational Representation Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-[#13251e]/80 px-4 py-3 text-xs leading-relaxed text-[#d6cfc2]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
        <p>
          <strong className="text-[#f5f1e8]">Educational Representation Notice:</strong>{' '}
          These interactive 3D particle models are scientifically informed structural representations designed for comparative microbiology and bio-gastronomy education. They are not experimentally validated molecular dynamics simulations, diagnostic tools, or clinical guidance.
        </p>
      </div>
    </section>
  );
}
