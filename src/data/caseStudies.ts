import { CaseStudy } from '../types';

export const ARCHIVE_STORAGE_KEY = 'paleo_ayurveda_explorer_imported_v1';

export const CANONICAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'les-pradelles-marrow-bark',
    title: 'Les Pradelles Marrow & Bark',
    shortTitle: 'Les Pradelles',
    siteRegion: 'Marillac-le-Franc, Charente, France',
    coordinates: '45.74° N, 0.44° E',
    chronology: '~57,000 BP (Quina Mousterian)',
    evidenceType: 'Zooarchaeological + Comparative Model',
    parameters: {
      temperatureC: 8,
      temperatureLabel: '2–12 °C (cold cave)',
      phValue: 5.6,
      phRangeLabel: '5.2–6.0 (tannin interface)',
      durationHours: 168,
      durationLabel: 'Up to 7+ d cold hold',
      matrix: 'Reindeer long-bone marrow & bark tannins',
    },
    metrics: {
      thermalEnergy: 18,
      phTransformation: 34,
      microbialSynergy: 28,
      nutrientRetention: 92,
      textualContinuity: 52,
    },
    processingMethod: {
      samskaraClass: 'Toṣa / Vibhāga & Kāla-saṃyoga (mechanical fracture & cold storage)',
      summary:
        'Systematic percussion breakage of Rangifer tarandus (reindeer) diaphyses at Les Pradelles enabled high-yield extraction of lipid-dense bone marrow, distinct from non-nutritional modification seen on hominin fragments. As a comparative bio-gastronomic model, low-temperature holding alongside tannin-rich temperate bark tissues (e.g., Quercus/Betula) is evaluated for reducing lipid autoxidation without boiling.',
      steps: [
        'Selective disarticulation of reindeer appendicular elements and periosteal scraping.',
        'Controlled hammerstone percussion along diaphyses to cleave cortical bone and expose intact marrow plugs.',
        'Cold ambient cavity staging below 10 °C to delay hydrolytic rancidity prior to consumption.',
        'Comparative bark-polyphenol wrapping/interfacing model assessed for antioxidant surface protection.',
      ],
    },
    compounds: [
      {
        name: 'Oleic acid (18:1 n-9)',
        chemicalClass: 'Monounsaturated fatty acid',
        databaseSource: 'FooDB',
        databaseId: 'FDB012858',
        role: 'Primary neutral lipid energy fraction in cervid bone marrow; relatively resistant to oxidation vs. PUFAs.',
        abundanceNote: 'Dominant MUFA',
      },
      {
        name: 'Gallic acid',
        chemicalClass: 'Phenolic acid / hydrolyzable tannin subunit',
        databaseSource: 'FooDB',
        databaseId: 'FDB000662',
        role: 'Free-radical scavenger and metal-ion chelator in bark extracts; delays lipid peroxidation.',
        abundanceNote: 'Bark model proxy',
      },
      {
        name: 'L-Tryptophan',
        chemicalClass: 'Essential aromatic amino acid',
        databaseSource: 'FooDB',
        databaseId: 'FDB002250',
        role: 'Trace protein precursor within marrow stroma and connective residues.',
        abundanceNote: 'Minor fraction',
      },
      {
        name: 'Calcium',
        chemicalClass: 'Alkaline earth mineral',
        databaseSource: 'FooDB',
        databaseId: 'FDB003513',
        role: 'Micro-fragmented hydroxyapatite mineral exchange at the marrow-endosteum boundary.',
        abundanceNote: 'Trace structural',
      },
    ],
    gutBrainPathway: {
      overview:
        'Lipid-rich marrow matrices paired with trace astringent polyphenols modulate postprandial satiety signaling and oxidative stress balance along the vagal-enteric axis.',
      steps: [
        {
          stage: '01 · Substrate',
          label: 'Marrow triacylglycerols & bark phenolics',
          mechanism: 'Cold mechanical release preserves unoxidized monounsaturated fatty acid chains alongside astringent galloyl moieties.',
        },
        {
          stage: '02 · Luminal Digestion',
          label: 'Micellar emulsification & polyphenol binding',
          mechanism: 'Bile-salt emulsification generates oleic acid-rich micelles while unabsorbed phenolics scavenge intraluminal lipid hydroperoxides.',
        },
        {
          stage: '03 · Enteric Transformation',
          label: 'OEA & phenolic acid metabolites',
          mechanism: 'Enterocytes synthesize oleoylethanolamide (OEA); colonic microbes cleave complex tannins toward low-MW gallic/urolithin-like derivatives.',
        },
        {
          stage: '04 · Signaling Axis',
          label: 'PPAR-α / vagal afferent satiety relay',
          mechanism: 'OEA activates intestinal PPAR-α receptors, relaying lipid-availability cues via vagal afferents to the nucleus tractus solitarius (NTS).',
        },
      ],
      modelCaveat:
        'Theoretical mechanistic synthesis derived from modern lipid/polyphenol biochemistry; direct Paleolithic microbiome outcomes remain unmeasured.',
    },
    charakaReference: {
      locus: 'Sūtrasthāna 27 & Vimānasthāna 1.21–22',
      sectionTitle: 'Annapānavidhi Adhyāya & Rasa Vimāna',
      sanskritExcerpt:
        'प्रकृति-करण-संयोग-राशि-देश-काल-उपयोगसंस्था-उपयोक्तृणि (aṣṭau āhāravidhi-viśeṣāyatanāni)',
      keyTerms: [
        { term: 'Majjā', gloss: 'Bone marrow; classified as a dense, unctuous (snigdha), heavy (guru) animal lipid tissue.' },
        { term: 'Karaṇa / Saṃskāra', gloss: 'Transformation of intrinsic food attributes through mechanical division, storage, and compounding.' },
        { term: 'Kaṣāya', gloss: 'Astringent taste property associated with tannin-bearing barks and botanical preservation matrices.' },
      ],
      commentary:
        'Classical Ayurvedic dietetics frames marrow as nutritionally heavy and requiring contextual preparation (Saṃskāra), pairing (Saṃyoga), and environmental calibration (Deśa/Kāla)—offering a conceptual parallel to Paleolithic mechanical extraction and cold-climate preservation. Historical-textual comparison only; not a dietary prescription.',
    },
    literatureReview: {
      summary:
        'Les Pradelles (Marillac-le-Franc) is a landmark Quina Mousterian hunting camp showing stark behavioral separation between intensive reindeer processing for nutritional marrow extraction and distinct, non-nutritional modification of Neanderthal remains. While bone percussion metrics are directly observed, bark-tannin wrapping remains an experimental conservation hypothesis requiring targeted organic residue analysis (GC-MS/LC-MS) to confirm.',
      evidenceStrength: 'Moderate',
      openQuestions: [
        'Can ancient lipid biomarker profiles distinguish bare bone storage from bark-encased cold caching?',
        'What seasonal fat-content shifts in Late Pleistocene reindeer governed peak marrow exploitation windows?',
        'How accurately do polyphenol-rich plant wrappers inhibit aldehyde rancidity at 4–8 °C?',
      ],
      citations: [
        {
          authors: 'Soulier, M.-C., Maureille, B., et al.',
          year: '2025',
          title: 'Mark-by-mark comparison of Neanderthal and reindeer remains at Les Pradelles',
          journal: 'Science Advances',
          focus: 'Distinguishes subsistence marrow breaking of prey from distinct hominin skeletal modification.',
        },
        {
          authors: 'Blasco, R., Rosell, J., et al.',
          year: '2019',
          title: 'Bone marrow storage and delayed consumption in the Paleolithic',
          journal: 'Science Advances',
          focus: 'Experimental framework quantifying lipid preservation inside intact cortical bone envelopes.',
        },
      ],
    },
  },
  {
    id: 'narmada-valley-fermentation',
    title: 'Narmada Valley Fermentation',
    shortTitle: 'Narmada Valley',
    siteRegion: 'Narmada Basin, Madhya Pradesh, India',
    coordinates: '22.65° N, 77.74° E',
    chronology: 'Holocene – Classical Continuum',
    evidenceType: 'Ethnobotanical + Textual + Microbiological',
    parameters: {
      temperatureC: 30,
      temperatureLabel: '26–34 °C (ambient clay)',
      phValue: 3.8,
      phRangeLabel: '3.5–4.1 (acidified)',
      durationHours: 72,
      durationLabel: '48–120 h submerged',
      matrix: 'Cereals, pulses, wild tubers & earthenware consortia',
    },
    metrics: {
      thermalEnergy: 32,
      phTransformation: 88,
      microbialSynergy: 95,
      nutrientRetention: 84,
      textualContinuity: 94,
    },
    processingMethod: {
      samskaraClass: 'Sandhāna / Kāla-prakarṣa (submerged time-mediated fermentation)',
      summary:
        'Multi-strain spontaneous fermentation performed in porous unglazed terracotta vessels across central Indian river-basin foodways. Submerged cooked grains, minor millets, or pulse slurries undergo sequential heterofermentative and homofermentative acidification driven by wild lactic acid bacteria (Lactobacillus, Leuconostoc) and ambient yeasts, markedly reducing phytate chelation and extending shelf stability in monsoon-warm climates.',
      steps: [
        'Coarse milling and parboiling of regional cereal/legume matrices to gelatinize starches.',
        'Submerged transfer into pre-conditioned earthenware vessels containing residual starter biofilms.',
        'Ambient anaerobic incubation at 26–34 °C for 48–120 h until pH falls below 4.1.',
        'Decanting or light tempering prior to consumption as sour gruel (Kāñjika-like) or condiment.',
      ],
    },
    compounds: [
      {
        name: 'L-Lactic acid',
        chemicalClass: 'Alpha-hydroxy organic acid',
        databaseSource: 'FooDB',
        databaseId: 'FDB003292',
        role: 'Primary acidification driver inhibiting spoilage pathogens and enhancing mineral solubility.',
        abundanceNote: 'High post-ferment',
      },
      {
        name: 'Acetic acid',
        chemicalClass: 'Short-chain carboxylic acid',
        databaseSource: 'FooDB',
        databaseId: 'FDB008299',
        role: 'Secondary metabolite from heterofermentative pathways contributing sour aromatic profile.',
        abundanceNote: 'Moderate',
      },
      {
        name: 'Butyric acid',
        chemicalClass: 'Short-chain fatty acid (SCFA)',
        databaseSource: 'FooDB',
        databaseId: 'FDB012062',
        role: 'Colonic fermentation end-product of resistant starch/fiber fractions; key colonocyte fuel.',
        abundanceNote: 'Indirect / colonic',
      },
      {
        name: 'Niacin (Nicotinic acid)',
        chemicalClass: 'Water-soluble B-vitamin',
        databaseSource: 'FooDB',
        databaseId: 'FDB001014',
        role: 'Bioavailability increased via microbial enzymatic synthesis and matrix softening.',
        abundanceNote: 'Elevated vs. raw',
      },
      {
        name: 'Phytic acid (myo-inositol-P6)',
        chemicalClass: 'Phosphorus-storage antinutrient',
        databaseSource: 'FooDB',
        databaseId: 'FDB000374',
        role: 'Progressively hydrolyzed by endogenous and microbial phytases at low pH (3.8–5.0).',
        abundanceNote: 'Depleted on aging',
      },
    ],
    gutBrainPathway: {
      overview:
        'Submerged organic-acid fermentation reshapes carbohydrate availability and liberates micronutrient complexes before ingestion, supplying prebiotic substrates and signaling acids linked to epithelial integrity.',
      steps: [
        {
          stage: '01 · Substrate',
          label: 'Gelatinized starch & phytate-mineral complexes',
          mechanism: 'Cooked grain-legume slurry provides fermentable oligosaccharides and chelated Fe/Zn/Ca.',
        },
        {
          stage: '02 · Microbial Step',
          label: 'LAB phytase & acidogenesis',
          mechanism: 'Falling pH activates phytases (lowering FDB000374) and yields L-lactate and acetate.',
        },
        {
          stage: '03 · Luminal Metabolite',
          label: 'SCFAs & resistant starch cross-feeding',
          mechanism: 'Post-ingestion oligosaccharides support colonic butyrate-producing taxa via cross-feeding networks.',
        },
        {
          stage: '04 · Signaling Axis',
          label: 'FFAR2/FFAR3 & mucosal homeostasis',
          mechanism: 'SCFAs engage free fatty acid receptors (GPR41/43) on enteroendocrine L-cells, modulating GLP-1 and epithelial tight-junction signaling.',
        },
      ],
      modelCaveat:
        'Representative biochemical pathway derived from fermented grain literature; individual microbiota composition drives high inter-subject variance.',
    },
    charakaReference: {
      locus: 'Sūtrasthāna 27 & Vimānasthāna 1.21',
      sectionTitle: 'Annapānavidhi — Sandhāna / Kāñjika Context',
      sanskritExcerpt:
        'सन्धान-काल-प्रकर्ष (sandhāna-kāla-prakarṣa — maturation through controlled duration)',
      keyTerms: [
        { term: 'Kāñjika', gloss: 'Fermented sour grain gruel described as light (laghu) and supportive of digestive readiness (dīpana).' },
        { term: 'Śukta', gloss: 'Acidic fermented botanical preparation produced via prolonged ambient maturation.' },
        { term: 'Kāla-prakarṣa', gloss: 'Time-dependent qualitative shift inside Saṃskāra taxonomy altering heaviness and aroma.' },
      ],
      commentary:
        'Within Sūtrasthāna 27, sour fermented gruels (Kāñjika and Śukta) occupy a dedicated functional food category praised for lightness relative to unfermented raw grains. This textual emphasis on maturation time aligns closely with modern observations of enzymatic phytate degradation and acidification.',
    },
    literatureReview: {
      summary:
        'Ethnobotanical surveys of central Indian riverine communities document resilient, low-energy wild fermentation traditions bridging agrarian and foraging foodways. Microbial sequencing of comparable traditional grain-gruel ferments consistently shows dramatic reductions in phytic acid (40–75%), improved mineral bioaccessibility, and enrichment of organic acids and B-vitamins.',
      evidenceStrength: 'High',
      openQuestions: [
        'Which unglazed clay pore geometries best sustain multi-season starter biofilm diversity in central India?',
        'How do monsoon humidity swings reshape lactic-acid vs. yeast dominance ratios in Narmada household vessels?',
        'What are the quantitative D-lactic vs. L-lactic acid isomer ratios across traditional pulse fermentations?',
      ],
      citations: [
        {
          authors: 'Tamang, J. P., et al.',
          year: '2020',
          title: 'Fermented foods in a global age: East meets West',
          journal: 'Comprehensive Reviews in Food Science and Food Safety',
          focus: 'Microbial ecology and nutritional shifts across traditional Asian cereal-legume fermentations.',
        },
        {
          authors: 'Gupta, R. K., Gangoliya, S. S., Singh, N. K.',
          year: '2015',
          title: 'Reduction of phytic acid and enhancement of bioavailable micronutrients in food grains',
          journal: 'Journal of Food Science and Technology',
          focus: 'Quantifies phytase-mediated hydrolysis across acid-fermented grain matrices.',
        },
      ],
    },
  },
  {
    id: 'wood-ash-alkaline-leaching',
    title: 'Wood-Ash Alkaline Leaching',
    shortTitle: 'Wood-Ash Leaching',
    siteRegion: 'Comparative — South Asia & Mesoamerica',
    coordinates: '17.07° N, 96.72° W (ref.)',
    chronology: 'Pre-modern – Classical Continuum',
    evidenceType: 'Archaeobotanical + Experimental Chemistry',
    parameters: {
      temperatureC: 92,
      temperatureLabel: '82–96 °C (steep)',
      phValue: 11.1,
      phRangeLabel: '10.2–11.8 (alkaline bath)',
      durationHours: 16,
      durationLabel: '1–2 h heat + 14 h hold',
      matrix: 'Hardwood ash leachate (K₂CO₃/Ca(OH)₂) & grains',
    },
    metrics: {
      thermalEnergy: 86,
      phTransformation: 96,
      microbialSynergy: 36,
      nutrientRetention: 80,
      textualContinuity: 88,
    },
    processingMethod: {
      samskaraClass: 'Kṣāra-prakṣālana & Agni-saṃnikarṣa (alkaline thermal leaching)',
      summary:
        'A convergent global food-chemistry technology combining filtered hardwood-ash alkaline lye (potassium carbonate / slaked lime analogs) with hot steeping, overnight resting, and repeated fresh-water rinsing. Alkaline cleavage dissolves hemicellulose pericarps, reduces antinutrients and bitter alkaloids, liberates covalently bound vitamin B3, and exchanges divalent calcium into the gelatinized starch matrix.',
      steps: [
        'Lixiviation (water percolation) of hardwood ash to isolate clear alkaline carbonate liquor (pH 10.5–11.8).',
        'Controlled thermal steeping of whole cereal grains or bitter seeds at 82–96 °C for 60–120 minutes.',
        'Quiescent overnight resting phase (12–14 h) enabling pericarp solubilization and mineral diffusion.',
        'Iterative neutral-water washing to strip loosened hulls and flush residual caustic alkalinity before milling.',
      ],
    },
    compounds: [
      {
        name: 'Niacin (Vitamin B3 / Nicotinic acid)',
        chemicalClass: 'Pyridinecarboxylic acid / vitamin',
        databaseSource: 'FooDB',
        databaseId: 'FDB001014',
        role: 'Liberated from bound niacytin and hemicellular complexes during alkaline hydrolysis (Nutrient ID: FDBN00041).',
        abundanceNote: 'Bioaccessible ↑',
      },
      {
        name: 'Calcium',
        chemicalClass: 'Alkaline earth mineral',
        databaseSource: 'FooDB',
        databaseId: 'FDB003513',
        role: 'Diffuses into endosperm starch granules during steep/rest cycle, elevating Ca:P ratio.',
        abundanceNote: 'Fortified 10–20×',
      },
      {
        name: 'L-Tryptophan',
        chemicalClass: 'Essential aromatic amino acid',
        databaseSource: 'FooDB',
        databaseId: 'FDB002250',
        role: 'Improved relative digestibility and ratio balance following alkaline alteration of zein-like storage proteins.',
        abundanceNote: 'Improved ratio',
      },
      {
        name: 'Phytic acid',
        chemicalClass: 'Phosphorus-storage antinutrient',
        databaseSource: 'FooDB',
        databaseId: 'FDB000374',
        role: 'Partially disrupted by elevated temperature, alkalinity, and physical pericarp decortication.',
        abundanceNote: 'Reduced post-wash',
      },
    ],
    gutBrainPathway: {
      overview:
        'Alkaline hydrolysis restructures grain proteins and liberates nicotinic acid and tryptophan precursors relevant to cellular NAD⁺ metabolism and serotonergic biosynthesis pathways.',
      steps: [
        {
          stage: '01 · Substrate',
          label: 'Bound niacytin & hemicellulose pericarp',
          mechanism: 'Raw cereal matrices sequester vitamin B3 inside indigestible ester linkages resistant to human enzymes.',
        },
        {
          stage: '02 · Chemical Cleavage',
          label: 'High-pH ester hydrolysis & Ca²⁺ uptake',
          mechanism: 'Hydroxide ions saponify ester bonds at pH 10.2–11.8, freeing nicotinic acid and swelling starch.',
        },
        {
          stage: '03 · Luminal Absorption',
          label: 'Free niacin & liberated amino acids',
          mechanism: 'Unbound niacin and tryptophan cross the small-intestinal brush border via SMCT1/B⁰AT1 transporters.',
        },
        {
          stage: '04 · Signaling Axis',
          label: 'NAD⁺ / kynurenine-serotonin precursor pool',
          mechanism: 'Adequate exogenous niacin preserves systemic tryptophan availability rather than shunting excess toward de novo NAD⁺ synthesis.',
        },
      ],
      modelCaveat:
        'Biochemical model established primarily in maize nixtamalization research; exact quantitative release rates depend heavily on ash species and rinsing cycles.',
    },
    charakaReference: {
      locus: 'Vimānasthāna 1.15–16',
      sectionTitle: 'Rasa Vimāna Adhyāya (Alkaline Moderation)',
      sanskritExcerpt:
        'अथ खलु त्रीणि द्रव्याणि नात्युपयुञ्जीताधिकमन्येभ्यो द्रव्येभ्यः; तद्यथा—पिप्पली, क्षारः, लवणमिति॥१५॥',
      keyTerms: [
        { term: 'Kṣāra', gloss: 'Alkaline/caustic ash extract prepared through controlled burning and water lixiviation.' },
        { term: 'Nātyupayuñjīta', gloss: 'Explicit textual directive advising against excessive habitual consumption of unbuffered Kṣāra.' },
        { term: 'Prakṣālana', gloss: 'Rinsing/leaching action required to remove caustic residue and sharpen final digestibility.' },
      ],
      commentary:
        'Charaka Saṃhitā explicitly recognizes Kṣāra (plant-ash alkali) as a potent transformative agent—yet pairs this recognition with a classic safety boundary in Vimānasthāna 1.15 against excessive unbuffered intake. This mirrors modern food chemistry: alkaline steep baths must be thoroughly rinsed before routine ingestion.',
    },
    literatureReview: {
      summary:
        'Cross-cultural archaeology documents wood-ash and lime alkaline steeping as one of the earliest high-precision chemical transformations in human subsistence. Beyond Mesoamerican maize nixtamalization, comparable plant-ash leachate methods across South Asia and temperate Eurasia detoxified bitter seeds, reduced mycotoxins, and dramatically raised niacin and calcium bioaccessibility.',
      evidenceStrength: 'High',
      openQuestions: [
        'How much variation in residual potassium vs. calcium carbonate alters gelatinization and sensory texture?',
        'Can standardized starch-granule birefringence markers reliably identify wood-ash leaching in South Asian archaeological residues?',
        'What rinsing thresholds minimize excess sodium/alkali load while preserving maximal micronutrient retention?',
      ],
      citations: [
        {
          authors: 'Serna-Saldivar, S. O., Chuck-Hernandez, C.',
          year: '2019',
          title: 'Food uses of lime-cooked corn with emphasis on tortillas and snacks',
          journal: 'Corn: Chemistry and Technology (3rd ed.)',
          focus: 'Detailed chemical kinetics of alkaline pericarp removal, calcium binding, and niacin release.',
        },
        {
          authors: 'Katz, S. H., Hediger, M. L., Valleroy, L. A.',
          year: '1974',
          title: 'Traditional maize processing techniques in the New World',
          journal: 'Science',
          focus: 'Classic anthropological-nutritional demonstration linking alkali processing to dietary B3 adequacy.',
        },
      ],
    },
  },
];

export const SAMPLE_IMPORT_JSON: CaseStudy = {
  id: 'andean-chuno-leaching',
  title: 'Andean Freeze-Thaw Chuño Leaching',
  shortTitle: 'Andean Chuño',
  siteRegion: 'Altiplano Highlands, Peru & Bolivia',
  coordinates: '16.29° S, 68.12° W',
  chronology: '~3,000 BP – Contemporary',
  evidenceType: 'Archaeobotanical + Cryo-Processing',
  parameters: {
    temperatureC: -5,
    temperatureLabel: '-8 to 14 °C (diurnal cycle)',
    phValue: 6.1,
    phRangeLabel: '5.8–6.4 (stream leach)',
    durationHours: 120,
    durationLabel: '5 days freeze-thaw + soak',
    matrix: 'Bitter frost-hardy Solanum tubers & glacial water',
  },
  metrics: {
    thermalEnergy: 12,
    phTransformation: 48,
    microbialSynergy: 42,
    nutrientRetention: 86,
    textualContinuity: 70,
  },
  processingMethod: {
    samskaraClass: 'Śīta-uṣṇa & Jala-śodhana (diurnal cryo-leaching & dehydration)',
    summary:
      'High-altitude diurnal freeze-thaw cycling ruptures potato parenchyma cell walls, enabling manual foot-expression and running cold-water leaching that removes bitter steroidal glycoalkaloids while concentrating shelf-stable starch reserves.',
    steps: [
      'Nocturnal radiative freezing at high altitude to form disruptive intracellular ice crystals.',
      'Daytime solar thawing coupled with mechanical compression to expel alkaloid-rich sap.',
      'Submerged cold-water rinsing (for white tunta/moraya variants) to lower soluble bitterness.',
      'Air-drying until moisture drops below 14% for multi-year storage stability.',
    ],
  },
  compounds: [
    {
      name: 'Calcium',
      chemicalClass: 'Alkaline earth mineral',
      databaseSource: 'FooDB',
      databaseId: 'FDB003513',
      role: 'Substantially concentrated on a dry-weight basis following cellular dehydration and stream mineral exchange.',
      abundanceNote: 'Concentrated',
    },
    {
      name: 'L-Tryptophan',
      chemicalClass: 'Essential aromatic amino acid',
      databaseSource: 'FooDB',
      databaseId: 'FDB002250',
      role: 'Preserved structural amino acid fraction inside intact tuber protein matrix.',
      abundanceNote: 'Moderate dry-wt',
    },
    {
      name: 'Phytic acid',
      chemicalClass: 'Phosphorus-storage antinutrient',
      databaseSource: 'FooDB',
      databaseId: 'FDB000374',
      role: 'Partially reduced during iterative cold-water stream leaching stages.',
      abundanceNote: 'Lowered post-leach',
    },
  ],
  gutBrainPathway: {
    overview:
      'Repeated freeze-thaw cycles increase retrograded resistant starch (RS3) fraction, shifting digestion away from rapid upper-gut glucose release toward slower colonic fermentation.',
    steps: [
      {
        stage: '01 · Substrate',
        label: 'High-glycoalkaloid bitter potato tubers',
        mechanism: 'Raw highland Solanum cultivars contain astringent defensive alkaloids that limit raw palatability.',
      },
      {
        stage: '02 · Physical Step',
        label: 'Cryo-rupture & amylose retrogradation',
        mechanism: 'Ice crystallization breaks membranes while repeated cooling aligns amylose chains into resistant starch crystallites.',
      },
      {
        stage: '03 · Luminal Fate',
        label: 'Colonic fermentation substrate',
        mechanism: 'Retrograded starch bypasses small-intestinal amylase, feeding SCFA-producing microbial consortia.',
      },
      {
        stage: '04 · Signaling Axis',
        label: 'Attenuated glycemic wave & SCFA signaling',
        mechanism: 'Moderated postprandial glucose excursion paired with colonic butyrate receptor engagement.',
      },
    ],
    modelCaveat:
      'Comparative food-science synthesis; glycoalkaloid removal efficiency varies with cultivar and water-exchange duration.',
  },
  charakaReference: {
    locus: 'Vimānasthāna 1.21–22 (Comparative Principle)',
    sectionTitle: 'Karaṇa / Śodhana Analog',
    sanskritExcerpt:
      'करणं पुनः स्वाभाविकानां द्रव्याणामभिसंस्कारः (processing modifies natural attributes)',
    keyTerms: [
      { term: 'Śodhana', gloss: 'Purification/detoxification via sequential soaking, washing, and physical extraction.' },
      { term: 'Kāla / Śīta', gloss: 'Environmental temperature cycling acting as a transformation vector.' },
    ],
    commentary:
      'Although geographically distinct from South Asia, chuño exemplifies the general Charaka principle of Karaṇa—rendering an otherwise inedible or heavy substrate shelf-stable and palatable through calibrated environmental processing.',
  },
  literatureReview: {
    summary:
      'Andean freeze-thaw dehydration represents a premier prehistoric cryo-engineering adaptation to unpredictable highland climates. Laboratory assays demonstrate marked reductions in total glycoalkaloids alongside elevated resistant starch and dry-weight mineral stability across prolonged storage.',
    evidenceStrength: 'Moderate',
    openQuestions: [
      'How do RS3 resistant starch levels compare between black chuño and stream-leached white tunta?',
      'Which ancestral wild potato landraces showed the highest alkaloid-to-starch leaching efficiency?',
    ],
    citations: [
      {
        authors: 'Peñarrieta, J. M., et al.',
        year: '2011',
        title: 'Total antioxidant capacity and phenolic compounds in chuño and tunta',
        journal: 'International Journal of Food Sciences and Nutrition',
        focus: 'Compares bioactive compound retention between sun-dried and water-leached freeze-dried potatoes.',
      },
    ],
  },
};
