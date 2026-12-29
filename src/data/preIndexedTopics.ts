import { CaseStudy } from '../types';

export interface PreIndexedTopic {
  id: string;
  keywords: string[];
  title: string;
  shortLabel: string;
  category: string;
  era: string;
  historyAndBehavior: string;
  biologyAndZoology: string;
  chemistryAndGastronomy: string;
  studyPayload: Omit<CaseStudy, 'id' | 'isUserImported'>;
}

export const PRE_INDEXED_TOPICS: PreIndexedTopic[] = [
  {
    id: 'sivapithecus-shivalik',
    keywords: [
      'sivapithecus',
      'ramapithecus',
      'shivalik',
      'siwalik',
      'miocene',
      'शिवापिथेकस',
      'रामापिथेकस',
    ],
    title: 'Sivapithecus & Ramapithecus (Shivalik Hominoids)',
    shortLabel: 'Sivapithecus & Shivalik',
    category: 'Miocene Paleo-Biology & Dental Chemistry',
    era: '~12.5 – 8.5 Mya · Shivalik Hills (Himachal / Punjab / Potwar)',
    historyAndBehavior:
      'Miocene apes inhabiting seasonal monsoon forests and river floodplains of the Shivalik foothills; once classified separately (Ramapithecus as a smaller-jawed morph) and later unified as key ancestral relatives of modern orangutans (Pongo) and early Asian hominoid lineages.',
    biologyAndZoology:
      'Possessed thick molar enamel, robust mandibles, and powerful zygomatic arches adapted for crushing hard nuts, seeds, and fibrous forest roots; shared territory with Gomphotherium (ancient elephants), Hipparion (three-toed horses), and Sivatherium (giant giraffids).',
    chemistryAndGastronomy:
      'Carbon isotope (δ13C) analysis of tooth enamel points to a predominantly C3 forest diet—hard fruits, mineral-rich tubers, and woody seeds—requiring extended salivary amylase exposure and mechanical mastication.',
    studyPayload: {
      title: 'Shivalik Miocene Hominoid Hard-Object Foraging',
      shortTitle: 'Shivalik Hominoids',
      siteRegion: 'Shivalik Hills, Himachal Pradesh & Sub-Himalayan Basin',
      coordinates: '31.42° N, 76.28° E',
      chronology: '~12.5 – 8.5 Mya (Late Miocene)',
      evidenceType: 'Isotopic Paleontology + Dental Microwear',
      parameters: {
        temperatureC: 27,
        temperatureLabel: '24–30 °C (Monsoon forest)',
        phValue: 6.8,
        phRangeLabel: '6.5–7.1 (Salivary)',
        durationHours: 2,
        durationLabel: 'Prolonged mastication',
        matrix: 'C3 hard nuts, fibrous roots & forest fruits',
      },
      metrics: {
        thermalEnergy: 5,
        phTransformation: 25,
        microbialSynergy: 65,
        nutrientRetention: 90,
        textualContinuity: 60,
      },
      processingMethod: {
        samskaraClass: 'Danta-Carvaṇa (Thick-Enamel Mechanical Mastication)',
        summary:
          'Heavy-duty molar grinding of hard-shelled C3 forest seeds, tubers, and fibrous plant matrices without external thermal processing.',
        steps: [
          'Foraging seasonal monsoon forest canopy and floodplain floor.',
          'Thick-enamel molar crushing to rupture lignified seed coats.',
          'Extended salivary enzymatic breakdown prior to swallowing.',
        ],
      },
      compounds: [
        {
          name: 'Phytosterols & Tocopherols (Vitamin E)',
          chemicalClass: 'Plant sterols / fat-soluble antioxidants',
          databaseSource: 'FooDB',
          databaseId: 'FDB003891',
          role: 'Extracted from hard forest seeds and nuts via prolonged mastication.',
          abundanceNote: 'Seed matrix',
        },
        {
          name: 'Resistant C3 Plant Polysaccharides',
          chemicalClass: 'Dietary fiber / complex carbohydrates',
          databaseSource: 'FooDB',
          databaseId: 'FDB001122',
          role: 'Fermented in the hindgut into short-chain fatty acids.',
          abundanceNote: 'High fibrous load',
        },
      ],
      gutBrainPathway: {
        overview:
          'High-mineral C3 forest seeds and dense plant lipids supported prolonged primate brain maturation and robust craniofacial musculature.',
        steps: [
          {
            stage: '01 · Enamel Adaptation',
            label: 'Thick molar enamel',
            mechanism: 'Resisted micro-fracture from grit and hard-shelled nuts.',
          },
          {
            stage: '02 · Hindgut Fermentation',
            label: 'Fiber-to-SCFA conversion',
            mechanism: 'Colonic microbes extracted steady energetic yield from fibrous C3 roots.',
          },
        ],
        modelCaveat:
          'Paleo-dietary reconstruction inferred from fossil δ13C enamel isotopes and comparative primate physiology.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 27.152',
        sectionTitle: 'Phala & Harītakī Varga (Forest Nuts & Fruits)',
        sanskritExcerpt: 'फलानां हि सतां प्रायो गुणाः स्निग्धाः कषायिणः',
        keyTerms: [
          {
            term: 'Phala-varga',
            gloss: 'Classical botanical grouping encompassing sub-Himalayan wild fruits and hard nuts.',
          },
          {
            term: 'Kaṣāya',
            gloss: 'Astringent forest-fruit character reflecting tannin and phenolic content.',
          },
        ],
        commentary:
          'Classifies astringent, unctuous forest nuts and fruits native to the sub-Himalayan foothills—illustrating ecological continuity with Miocene foraging landscapes.',
      },
      literatureReview: {
        summary:
          'Stable carbon isotopes and dental microwear patterns in Shivalik Sivapithecus and Ramapithecus fossils reveal an evolutionary adaptation toward tough, seasonal C3 forest foods prior to later grassland expansions.',
        evidenceStrength: 'High',
        openQuestions: [
          'Exact seasonal transition between C3 forest fruits and early C4 grassland foraging in the late Miocene?',
        ],
        citations: [
          {
            authors: 'Nelson, S. V.',
            year: '2007',
            title: 'Isotopic reconstructions of habitat change surrounding the extinction of Sivapithecus',
            journal: 'Palaeogeography, Palaeoclimatology, Palaeoecology',
            focus: 'Links Miocene monsoon shifts and C3 canopy contraction to hominoid habitat dynamics.',
          },
        ],
      },
    },
  },
  {
    id: 'narmada-hathnora',
    keywords: ['narmada', 'hathnora', 'skull', 'india', 'नर्मदा'],
    title: 'Narmada Human (Hathnora Fossil)',
    shortLabel: 'Narmada Human',
    category: 'History & Paleo-Biology',
    era: '~300,000 – 500,000 BP · Madhya Pradesh, India',
    historyAndBehavior:
      'Among the oldest hominin fossils in South Asia; lived in riverine floodplains alongside megafauna and crafted heavy Acheulean stone hand-axes.',
    biologyAndZoology:
      'Thick cranial vault (~1,155–1,421 cc capacity) showing mosaic traits between Homo erectus and archaic Homo sapiens; coexisted with Elephas namadicus and fossil hippopotamus.',
    chemistryAndGastronomy:
      'Relied on raw/pounded riverine tubers, aquatic mollusks, and scavenged megafauna marrow rich in essential long-chain fatty acids and bioavailable iron.',
    studyPayload: {
      title: 'Narmada Riverine Megafauna & Tuber Matrix',
      shortTitle: 'Narmada Hathnora',
      siteRegion: 'Hathnora, Narmada Valley, India',
      coordinates: '22.87° N, 77.88° E',
      chronology: '~300,000 BP (Middle Pleistocene)',
      evidenceType: 'Paleoanthropological + Lithic Assemblage',
      parameters: {
        temperatureC: 35,
        temperatureLabel: 'Ambient / Sun-cured',
        phValue: 6.4,
        phRangeLabel: '6.2–6.6',
        durationHours: 24,
        durationLabel: '24 hrs mechanical prep',
        matrix: 'Riverine tubers & megafauna marrow',
      },
      metrics: {
        thermalEnergy: 20,
        phTransformation: 35,
        microbialSynergy: 60,
        nutrientRetention: 88,
        textualContinuity: 75,
      },
      processingMethod: {
        samskaraClass: 'Mardana (Mechanical Pounding)',
        summary:
          'Stone-hammer crushing of tough riverine roots and marrow bones prior to widespread thermal hearth mastery.',
        steps: [
          'River cobble selection for anvil/hammer percussion.',
          'Mechanical fiber rupture of wild floodplain tubers.',
          'Direct marrow extraction from fractured limb elements.',
        ],
      },
      compounds: [
        {
          name: 'Docosahexaenoic Acid (DHA)',
          chemicalClass: 'Omega-3 polyunsaturated fatty acid',
          databaseSource: 'FooDB',
          databaseId: 'FDB012761',
          role: 'Key structural neural lipid linked to hominin encephalization.',
          abundanceNote: 'Marrow/aquatic proxy',
        },
        {
          name: 'Oleic acid (18:1 n-9)',
          chemicalClass: 'Monounsaturated fatty acid',
          databaseSource: 'FooDB',
          databaseId: 'FDB012858',
          role: 'Stable caloric lipid energy density inside cortical bone envelopes.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Pre-crushed starches and high-density lipids reduced gut energy expenditure, supporting sustained cortical metabolism.',
        steps: [
          {
            stage: '01 · Substrate',
            label: 'Marrow + riverine tubers',
            mechanism: 'High-calorie lipid-starch synergy from floodplain resources.',
          },
          {
            stage: '02 · Allocation',
            label: 'Reduced mechanical digestion cost',
            mechanism: 'External cobble crushing lowered oral and gastric transit effort.',
          },
        ],
        modelCaveat:
          'Exploratory reconstruction bridging Middle Pleistocene fauna with nutritional biochemistry.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 27.35',
        sectionTitle: 'Māṃsa Varga (Anūpa / Riverine Fauna)',
        sanskritExcerpt: 'अनूपदेशजानां हि बृंहणं बलवर्धनम्',
        keyTerms: [
          {
            term: 'Anūpa',
            gloss: 'Riverine, marshy ecological zone characterized by dense fauna and moisture-rich flora.',
          },
          {
            term: 'Mardana',
            gloss: 'Physical crushing/trituration altering coarse structural integrity.',
          },
        ],
        commentary:
          'Describes heavy, strength-promoting properties of wetland and river-basin fauna within classical ecological dietetics.',
      },
      literatureReview: {
        summary:
          'Hathnora demonstrates enduring South Asian hominin adaptation to warm tropical river ecosystems paired with Acheulean percussive tool traditions.',
        evidenceStrength: 'High',
        openQuestions: [
          'Which exact botanical species left micro-residues on Hathnora chopper tools?',
        ],
        citations: [
          {
            authors: 'Sonakia, A.',
            year: '1984',
            title: 'The skull cap of early man and associated mammalian fauna from Narmada Valley alluvium',
            journal: 'Records of the Geological Survey of India',
            focus: 'Original stratigraphic report of the Hathnora hominin calvarium.',
          },
        ],
      },
    },
  },
  {
    id: 'mastery-of-fire',
    keywords: ['fire', 'cooking', 'roasting', 'stone-boiling', 'africa', 'rift', 'आग'],
    title: 'Mastery of Fire & Thermal Gastronomy',
    shortLabel: 'Mastery of Fire',
    category: 'Chemistry & Evolution',
    era: '~400,000 – 1,000,000 BP · Out-of-Africa & Global Transition',
    historyAndBehavior:
      'Hearth-centered social gathering extended waking hours, protected against nocturnal predators, and catalyzed cooperative teaching and storytelling.',
    biologyAndZoology:
      'Reduced jaw size, smaller teeth, and a shorter digestive tract relative to body mass (Expensive Tissue Hypothesis), freeing metabolic energy for a larger brain.',
    chemistryAndGastronomy:
      'Maillard reaction, protein denaturation, and starch gelatinization boosted caloric bioavailability substantially while neutralizing parasites and raw toxins.',
    studyPayload: {
      title: 'Hearth Roasting & Maillard Bioavailability Shift',
      shortTitle: 'Hearth Roasting',
      siteRegion: 'East African Rift & Old World Paleolithic Hearths',
      coordinates: '1.29° S, 36.82° E',
      chronology: '~400,000 BP (Middle Pleistocene)',
      evidenceType: 'Experimental Bio-Energetics + Archaeology',
      parameters: {
        temperatureC: 160,
        temperatureLabel: '140–180 °C (Ember roast)',
        phValue: 6.5,
        phRangeLabel: '6.3–6.8',
        durationHours: 2,
        durationLabel: '2 hrs slow ember',
        matrix: 'Tubers & wild game muscle',
      },
      metrics: {
        thermalEnergy: 90,
        phTransformation: 40,
        microbialSynergy: 25,
        nutrientRetention: 78,
        textualContinuity: 95,
      },
      processingMethod: {
        samskaraClass: 'Agni-Sannikarṣa (Thermal Transformation)',
        summary:
          'Direct ember roasting denatures antinutrients and gelatinizes complex crystalline starches into rapidly digestible fuels.',
        steps: [
          'Ember bed preparation from hardwood fuel.',
          'Slow thermal exposure within radiant zone.',
          'Charcoal-ash jacket buffering against surface scorching.',
        ],
      },
      compounds: [
        {
          name: 'Gelatinized Amylopectin',
          chemicalClass: 'Modified polysaccharide',
          databaseSource: 'FooDB',
          databaseId: 'FDB001122',
          role: 'Rapidly digestible glucose source supporting high neural ATP demand.',
        },
        {
          name: 'L-Tryptophan',
          chemicalClass: 'Essential aromatic amino acid',
          databaseSource: 'FooDB',
          databaseId: 'FDB002250',
          role: 'Retained across gentle roasting; precursor for neurotransmitter pathways.',
        },
      ],
      gutBrainPathway: {
        overview:
          'External thermal pre-digestion lowered gastrointestinal ATP cost and increased net caloric extraction.',
        steps: [
          {
            stage: '01 · Thermal',
            label: 'Protein denaturation',
            mechanism: 'Unfolds triple-helix collagen for rapid enzymatic cleavage.',
          },
          {
            stage: '02 · Energetics',
            label: 'Expensive tissue reallocation',
            mechanism: 'Lower digestive overhead aligns with expanded cortical energy budgets.',
          },
        ],
        modelCaveat:
          'Broad evolutionary energetic synthesis; exact onset timing of habitual hearth cooking remains actively debated.',
      },
      charakaReference: {
        locus: 'Vimānasthāna 1.21',
        sectionTitle: 'Agni-Sannikarṣa Saṃskāra',
        sanskritExcerpt: 'अग्नि-सन्निकर्षः (transformation through controlled contact with fire)',
        keyTerms: [
          {
            term: 'Agni-sannikarṣa',
            gloss: 'Thermal contact transforming dense raw foods into lighter, bio-assimilable preparations.',
          },
        ],
        commentary:
          'Explicitly enumerates fire contact as a primary vector altering heavy raw substrates into digestible nourishment.',
      },
      literatureReview: {
        summary:
          'Thermal cooking acted as a transformative bio-energetic catalyst for human brain and social evolution across African and Eurasian dispersal corridors.',
        evidenceStrength: 'High',
        openQuestions: ['Earliest controlled stone-boiling vs. direct ember roasting ratios?'],
        citations: [
          {
            authors: 'Wrangham, R., Carmody, R.',
            year: '2010',
            title: 'Human adaptation to the control of fire',
            journal: 'Evolutionary Anthropology',
            focus: 'Quantifies energetic advantages of cooked starch and protein matrices.',
          },
        ],
      },
    },
  },
  {
    id: 'bhimbetka-honey',
    keywords: ['bhimbetka', 'art', 'painting', 'honey', 'भीमबेटका'],
    title: 'Bhimbetka Rock Shelters & Honey Gathering',
    shortLabel: 'Bhimbetka Honey',
    category: 'Behavior & Ecology',
    era: '~30,000 – 100,000 BP · Vindhya Range, India',
    historyAndBehavior:
      'Multigenerational cave art depicting cooperative hunting, rhythmic dance, and perilous cliff-side harvesting of wild rock-bee honey.',
    biologyAndZoology:
      'High endurance and spatial coordination; seasonal foraging of wild bees (Apis dorsata), spotted deer, and forest tubers.',
    chemistryAndGastronomy:
      'Raw wild honey supplied rapid glucose, prebiotic oligosaccharides, and enzymatic hydrogen-peroxide antimicrobial protection.',
    studyPayload: {
      title: 'Bhimbetka Wild Honey & Forest Tuber Synergy',
      shortTitle: 'Bhimbetka Honey',
      siteRegion: 'Bhimbetka, Madhya Pradesh, India',
      coordinates: '22.94° N, 77.61° E',
      chronology: '~30,000 BP (Upper Paleolithic / Mesolithic)',
      evidenceType: 'Rock-Art Ethnography + Biochemical Analysis',
      parameters: {
        temperatureC: 28,
        temperatureLabel: '25–30 °C (Raw / unheated)',
        phValue: 3.9,
        phRangeLabel: '3.7–4.2 (Acidic honey)',
        durationHours: 1,
        durationLabel: 'Immediate pairing',
        matrix: 'Raw Apis dorsata honey & wild yam',
      },
      metrics: {
        thermalEnergy: 10,
        phTransformation: 65,
        microbialSynergy: 85,
        nutrientRetention: 96,
        textualContinuity: 90,
      },
      processingMethod: {
        samskaraClass: 'Madhu-Yogavāhi (Unheated Bio-Catalytic Pairing)',
        summary:
          'Raw unheated wild honey utilized as a natural antimicrobial humectant and rapid carbohydrate carrier alongside forest tubers.',
        steps: [
          'Seasonal cliff-face harvesting of wild combs.',
          'Cold gravity separation preserving raw enzymes.',
          'Unheated pairing with cooled roasted roots.',
        ],
      },
      compounds: [
        {
          name: 'Gluconic Acid & Oligosaccharides',
          chemicalClass: 'Organic acid / prebiotic fraction',
          databaseSource: 'FooDB',
          databaseId: 'FDB008312',
          role: 'Maintains low pH antimicrobial activity and supports Bifidobacteria.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Prebiotic honey oligosaccharides act as selective distal-colon substrates alongside fast glycemic energy replenishment.',
        steps: [
          {
            stage: '01 · Prebiotic',
            label: 'Honey oligosaccharides',
            mechanism: 'Selective microbial fermentation yielding benign organic acids.',
          },
        ],
        modelCaveat:
          'Ethnographic analogy inferred from Bhimbetka rock-art iconography and wild honey composition.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 27.245',
        sectionTitle: 'Madhu Varga (Yogavāhi Principle)',
        sanskritExcerpt: 'उष्णं उष्णातुरे चामं मधु हन्यात्',
        keyTerms: [
          {
            term: 'Yogavāhi',
            gloss: 'Catalytic carrier quality attributed to unheated raw honey.',
          },
        ],
        commentary:
          'Emphasizes keeping honey unheated—preserving heat-sensitive enzymes and organic acid balance.',
      },
      literatureReview: {
        summary:
          'Rock-shelter art documents sophisticated cooperative foraging and ecological knowledge across central Indian sandstone landscapes.',
        evidenceStrength: 'High',
        openQuestions: ['Use of plant-smoke torches during Mesolithic honey raids?'],
        citations: [],
      },
    },
  },
  {
    id: 'mousterian-tools',
    keywords: ['mousterian', 'tools', 'levallois', 'flint', 'birch', 'औजार'],
    title: 'Mousterian & Levallois Precision Stone Tools',
    shortLabel: 'Levallois & Tar',
    category: 'Technology & Cognition',
    era: '~160,000 – 40,000 BP · Eurasia & India',
    historyAndBehavior:
      'Pre-planned geometric core shaping (Levallois technique) requiring multi-step mental visualization and intergenerational instruction.',
    biologyAndZoology:
      'Enhanced motor-cortex dexterity, asymmetric hand dominance, and robust right-arm humeral bone density from thrusting spears.',
    chemistryAndGastronomy:
      'Birch-bark tar distillation (dry pyrolysis at ~350 °C) functioned as an early synthetic thermoplastic adhesive for hafting tools.',
    studyPayload: {
      title: 'Birch-Tar Dry Pyrolysis & Tool Hafting Chemistry',
      shortTitle: 'Birch-Tar Pyrolysis',
      siteRegion: 'European & Central Asian Mousterian Sites',
      coordinates: '45.00° N, 1.00° E',
      chronology: '~80,000 BP (Middle Paleolithic)',
      evidenceType: 'Archaeometric Pyrolysis + Experimental Replication',
      parameters: {
        temperatureC: 350,
        temperatureLabel: '340–370 °C (Anaerobic pit)',
        phValue: 5.5,
        phRangeLabel: '5.2–5.8',
        durationHours: 4,
        durationLabel: '4 hrs oxygen-free heating',
        matrix: 'Betula (birch) bark resin',
      },
      metrics: {
        thermalEnergy: 95,
        phTransformation: 55,
        microbialSynergy: 15,
        nutrientRetention: 70,
        textualContinuity: 65,
      },
      processingMethod: {
        samskaraClass: 'Puṭapāka (Closed-Pit Dry Distillation)',
        summary:
          'Oxygen-free subterranean heating of birch bark synthesizes a waterproof thermoplastic adhesive prior to ceramic vessels.',
        steps: [
          'Tight concentric birch-bark rolling.',
          'Ash and damp-soil oxygen exclusion sealing.',
          'Controlled ember heating and condensate recovery.',
        ],
      },
      compounds: [
        {
          name: 'Betulin & Lupeol',
          chemicalClass: 'Pentacyclic triterpenoids',
          databaseSource: 'IMPPAT',
          databaseId: 'IMPHY002914',
          role: 'Confers waterproof thermoplastic adhesion and antimicrobial resistance.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Non-dietary analog demonstrating executive working memory, temperature regulation, and multi-stage chemical transformation.',
        steps: [
          {
            stage: '01 · Cognition',
            label: 'Hierarchical mental template',
            mechanism: 'Sequenced flaking and oxygen-free distillation control.',
          },
        ],
        modelCaveat:
          'Non-edible technological benchmark illustrating Paleolithic command of closed-vessel chemistry.',
      },
      charakaReference: {
        locus: 'Rasaratna Samuccaya 10.48 (Comparative)',
        sectionTitle: 'Puṭapāka & Pātana Yantra',
        sanskritExcerpt: 'पुटपाक-विधि (sealed subterranean thermal treatment)',
        keyTerms: [
          {
            term: 'Puṭapāka',
            gloss: 'Closed-chamber heating minimizing oxidation during botanical extraction.',
          },
        ],
        commentary:
          'Parallels later classical South Asian closed-vessel distillation and resin extraction concepts.',
      },
      literatureReview: {
        summary:
          'Proves Neanderthals mastered temperature-controlled anaerobic pyrolysis long before pottery technology.',
        evidenceStrength: 'High',
        openQuestions: ['Above-ground condensation vs. underground pit synthesis efficiency?'],
        citations: [],
      },
    },
  },
  {
    id: 'el-sidron-medicine',
    keywords: ['medicine', 'herbs', 'el sidron', 'poplar', 'yarrow', 'जड़ीबूटी'],
    title: 'Neanderthal Self-Medication (El Sidrón)',
    shortLabel: 'El Sidrón Herbs',
    category: 'Ethnopharmacology',
    era: '~49,000 BP · Asturias, Spain',
    historyAndBehavior:
      'Targeted foraging of bitter non-nutritional botanicals correlated with dental abscesses and gastrointestinal parasites.',
    biologyAndZoology:
      'Dental calculus metagenomics detected poplar bark (salicin) and Penicillium fungal DNA in an individual with Enterocytozoon bieneusi infection.',
    chemistryAndGastronomy:
      'Salicin converts in vivo toward salicylic acid, while yarrow sesquiterpenes provide astringent bitterness.',
    studyPayload: {
      title: 'El Sidrón Poplar Bark & Penicillium Self-Medication',
      shortTitle: 'El Sidrón',
      siteRegion: 'El Sidrón Cave, Asturias, Spain',
      coordinates: '43.38° N, 5.35° W',
      chronology: '~49,000 BP (Late Mousterian)',
      evidenceType: 'Dental Calculus Metagenomics',
      parameters: {
        temperatureC: 37,
        temperatureLabel: '37 °C (Direct mastication)',
        phValue: 6.8,
        phRangeLabel: '6.5–7.2 (Salivary)',
        durationHours: 0.5,
        durationLabel: '30 min mastication',
        matrix: 'Populus bark & Penicillium sp.',
      },
      metrics: {
        thermalEnergy: 15,
        phTransformation: 30,
        microbialSynergy: 95,
        nutrientRetention: 92,
        textualContinuity: 88,
      },
      processingMethod: {
        samskaraClass: 'Dravyaguṇa Direct Mastication',
        summary:
          'Direct chewing of bitter salicylic-glycoside barks and fungal mycelia without boiling.',
        steps: [
          'Selection of bitter bark and vegetative fungal tissue.',
          'Salivary enzymatic hydrolysis during mastication.',
          'Systemic mucosal absorption.',
        ],
      },
      compounds: [
        {
          name: 'Salicin',
          chemicalClass: 'Phenolic glycoside',
          databaseSource: 'IMPPAT',
          databaseId: 'IMPHY004122',
          role: 'Anti-inflammatory and analgesic botanical precursor.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Salivary and gut beta-glucosidases cleave salicin into saligenin prior to hepatic oxidation.',
        steps: [
          {
            stage: '01 · Enzymatic',
            label: 'Salicin hydrolysis',
            mechanism: 'Cleavage releases bioactive salicylate precursor.',
          },
        ],
        modelCaveat:
          'Metagenomic finding confirms ingestion; therapeutic intent and dosage precision remain inferential.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 4.8',
        sectionTitle: 'Śūlapraśamana & Vedanāsthāpana',
        sanskritExcerpt: 'तिक्त-कषाय द्रव्याणि (bitter and astringent botanicals)',
        keyTerms: [
          {
            term: 'Tikta',
            gloss: 'Bitter botanical taste profile linked with cleansing bark extracts.',
          },
        ],
        commentary:
          'Historical classification parallels Paleolithic selection of bitter, non-caloric barks during physical discomfort.',
      },
      literatureReview: {
        summary:
          'Shotgun DNA sequencing of dental plaque revealed surprisingly sophisticated plant-use divergence across Neanderthal ecology.',
        evidenceStrength: 'High',
        openQuestions: ['How was safe bitterness-guided intake calibrated?'],
        citations: [
          {
            authors: 'Weyrich, L. S., et al.',
            year: '2017',
            title: 'Neanderthal behaviour, diet, and disease inferred from ancient DNA in dental calculus',
            journal: 'Nature',
            focus: 'Documents Populus, Achillea, and Penicillium sequences in El Sidrón calculus.',
          },
        ],
      },
    },
  },
  {
    id: 'les-pradelles-ritual',
    keywords: ['marrow', 'les pradelles', 'cannibalism', 'ritual', 'bone', 'हड्डी'],
    title: 'Les Pradelles Ritual Defleshing vs. Marrow Diet',
    shortLabel: 'Les Pradelles Marrow',
    category: 'Archaeology & Zoology',
    era: '~57,000 BP · Charente, France',
    historyAndBehavior:
      'Intensive fracturing of reindeer long bones for marrow contrasts starkly against selective non-nutritional modification of Neanderthal fragments—pointing toward mortuary ritual.',
    biologyAndZoology:
      'High-fat marrow diet sustained heavy lean muscle mass in glacial steppe-forest climates.',
    chemistryAndGastronomy:
      'Cervid long-bone marrow concentrates monounsaturated oleic acid and ether lipids supporting cold-climate energy budgets.',
    studyPayload: {
      title: 'Les Pradelles Reindeer Marrow & Mortuary Differentiation',
      shortTitle: 'Les Pradelles II',
      siteRegion: 'Marillac-le-Franc, France',
      coordinates: '45.74° N, 0.44° E',
      chronology: '~57,000 BP (Quina Mousterian)',
      evidenceType: 'Zooarchaeology + Taphonomic Cut-Mark Analysis',
      parameters: {
        temperatureC: 85,
        temperatureLabel: '80–90 °C (Rendering model)',
        phValue: 6.7,
        phRangeLabel: '6.5–7.0',
        durationHours: 6,
        durationLabel: '6 hrs lipid rendering',
        matrix: 'Rangifer tarandus (reindeer) femur marrow',
      },
      metrics: {
        thermalEnergy: 75,
        phTransformation: 25,
        microbialSynergy: 40,
        nutrientRetention: 94,
        textualContinuity: 85,
      },
      processingMethod: {
        samskaraClass: 'Majjā-Niṣkarṣaṇa (Marrow Extraction)',
        summary:
          'Percussion fracturing of ungulate limb bones for high-density monounsaturated lipid nutrition.',
        steps: ['Anvil percussion', 'Marrow plug extraction', 'Gentle rendering / storage'],
      },
      compounds: [
        {
          name: 'Oleic Acid & Alkylglycerols',
          chemicalClass: 'MUFA / ether lipids',
          databaseSource: 'FooDB',
          databaseId: 'FDB012858',
          role: 'Dense energy substrate resistant to cold-storage oxidation.',
        },
      ],
      gutBrainPathway: {
        overview:
          'High lipid-to-protein ratio prevented lean-protein nitrogen overload during Ice Age winters.',
        steps: [
          {
            stage: '01 · Metabolic',
            label: 'Lipid-protein buffering',
            mechanism: 'Supports high resting metabolic demand in cold habitats.',
          },
        ],
        modelCaveat:
          'Integrates direct taphonomic bone breakage evidence with comparative metabolic nutrition.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 27.82',
        sectionTitle: 'Bṛṃhaṇa & Majjā Guṇa',
        sanskritExcerpt: 'मज्जा स्निग्धः गुरुः बृंहणः',
        keyTerms: [
          {
            term: 'Majjā',
            gloss: 'Bone marrow classified as unctuous and tissue-sustaining.',
          },
        ],
        commentary:
          'Identifies marrow among the densest classical lipidic food substrates.',
      },
      literatureReview: {
        summary:
          'Mark-by-mark comparisons confirm distinct nutritional treatment of reindeer prey versus cultural handling of hominin remains.',
        evidenceStrength: 'High',
        openQuestions: ['Secondary mortuary destinations of defleshed Neanderthal elements?'],
        citations: [],
      },
    },
  },
  {
    id: 'chyme-fermentation',
    keywords: ['chyme', 'fermentation', 'bacteria', 'gut', 'microbiome', 'बैक्टीरिया'],
    title: 'Herbivore Chyme & Microbial Fermentation',
    shortLabel: 'Chyme Fermentation',
    category: 'Microbiology & Gut-Brain',
    era: 'Pre-Fire to Mesolithic · Arctic & Eurasian Steppes',
    historyAndBehavior:
      'Consumption of partially digested plant matter from ungulate stomachs and pit-aged animal fats mitigated winter micronutrient scarcity.',
    biologyAndZoology:
      'Supplied plant-derived ascorbic acid, menaquinones, and environmental lactic-acid bacteria rarely found in muscle meat alone.',
    chemistryAndGastronomy:
      'Microbial fermentation converts refractory carbohydrates and bitter alkaloids into short-chain fatty acids.',
    studyPayload: {
      title: 'Pre-Digested Herbivore Chyme & Pit Fermentation',
      shortTitle: 'Pit Fermentation',
      siteRegion: 'Eurasian Steppe & Sub-Arctic Sites',
      coordinates: '55°–68° N · Eurasian Steppe belt',
      chronology: '~60,000 BP',
      evidenceType: 'Ethnographic Analogy + Microbial Ecology',
      parameters: {
        temperatureC: 12,
        temperatureLabel: '8–15 °C (Sub-soil pit)',
        phValue: 4.5,
        phRangeLabel: '4.2–4.8 (Lactic acid)',
        durationHours: 240,
        durationLabel: '10 days anaerobic aging',
        matrix: 'Herbivore rumen contents & fermented lipids',
      },
      metrics: {
        thermalEnergy: 5,
        phTransformation: 85,
        microbialSynergy: 98,
        nutrientRetention: 91,
        textualContinuity: 80,
      },
      processingMethod: {
        samskaraClass: 'Sandhāna (Anaerobic Microbial Alchemy)',
        summary:
          'Sub-soil anaerobic aging utilizes lactic-acid bacteria to pre-digest proteins and stabilize lipids.',
        steps: ['Earth pit excavation', 'Leaf / hide wrapping', '10-day anaerobic aging'],
      },
      compounds: [
        {
          name: 'Butyric Acid',
          chemicalClass: 'Short-chain fatty acid (SCFA)',
          databaseSource: 'FooDB',
          databaseId: 'FDB012062',
          role: 'Key colonocyte fuel associated with epithelial barrier integrity.',
        },
        {
          name: 'L-Lactic Acid',
          chemicalClass: 'Alpha-hydroxy organic acid',
          databaseSource: 'FooDB',
          databaseId: 'FDB003292',
          role: 'Lowers matrix pH to inhibit spoilage organisms.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Fermented substrates supply diverse microbes and organic acids influencing vagal and enteroendocrine signaling.',
        steps: [
          {
            stage: '01 · Microbiome',
            label: 'Acidogenic consortia',
            mechanism: 'Lowers luminal pH while cross-feeding SCFA pathways.',
          },
        ],
        modelCaveat:
          'Ethnographically grounded hypothesis; direct Paleolithic rumen-content preservation is rare.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 27.229',
        sectionTitle: 'Takra & Sandhāna Kalpanā',
        sanskritExcerpt: 'सन्धान-कल्पना (controlled fermentation preparations)',
        keyTerms: [
          {
            term: 'Sandhāna',
            gloss: 'Time-mediated fermentation softening coarse substrates.',
          },
        ],
        commentary:
          'Praises aged fermented liquids for enkindling digestive readiness (Agni).',
      },
      literatureReview: {
        summary:
          'Helps explain how high-latitude foragers sustained vitamin intake and microbial diversity with minimal plant agriculture.',
        evidenceStrength: 'Moderate',
        openQuestions: ['Horizontal gene exchange between environmental microbes and ancestral guts?'],
        citations: [],
      },
    },
  },
  {
    id: 'shanidar-compassion',
    keywords: ['shanidar', 'care', 'compassion', 'burial', 'elderly', 'समाधि'],
    title: 'Shanidar Cave Compassion & Disability Care',
    shortLabel: 'Shanidar Care',
    category: 'Social Behavior & Care',
    era: '~50,000 – 70,000 BP · Zagros Mountains, Iraq',
    historyAndBehavior:
      'Shanidar 1 survived severe cranial trauma, unilateral blindness, and limb loss for decades—reflecting prolonged community care and provisioning.',
    biologyAndZoology:
      'Healed skeletal fractures indicate extended immobilization, wound management, and assisted soft-food nutrition.',
    chemistryAndGastronomy:
      'Alpine botanical pollen clusters (Achillea, Ephedra) sparked decades of research into medicinal bedding versus taphonomic deposition.',
    studyPayload: {
      title: 'Shanidar Botanical Bedding & Assisted Nutrition',
      shortTitle: 'Shanidar Care',
      siteRegion: 'Shanidar Cave, Kurdistan, Iraq',
      coordinates: '36.83° N, 44.22° E',
      chronology: '~60,000 BP (Middle Paleolithic)',
      evidenceType: 'Osteobiography + Palynology',
      parameters: {
        temperatureC: 30,
        temperatureLabel: 'Ambient / Warm poultice',
        phValue: 6.5,
        phRangeLabel: '6.2–6.8',
        durationHours: 72,
        durationLabel: 'Continuous care cycle',
        matrix: 'Achillea & alpine botanicals',
      },
      metrics: {
        thermalEnergy: 20,
        phTransformation: 30,
        microbialSynergy: 70,
        nutrientRetention: 85,
        textualContinuity: 82,
      },
      processingMethod: {
        samskaraClass: 'Vraṇa-Ropaṇa (Comparative Care Analog)',
        summary:
          'Social provisioning of soft foods paired with possible astringent alpine botanical contact.',
        steps: ['Herb gathering (hypothesized)', 'Mechanical paste crushing', 'Topical / soft-diet support'],
      },
      compounds: [
        {
          name: 'Apigenin & Flavonoids',
          chemicalClass: 'Polyphenolic flavone',
          databaseSource: 'IMPPAT',
          databaseId: 'IMPHY008912',
          role: 'Botanical antioxidant compound documented in yarrow (Achillea) species.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Long-term social cooperation buffers physiological stress pathways during severe recovery.',
        steps: [
          {
            stage: '01 · Social Axis',
            label: 'Cooperative provisioning',
            mechanism: 'Sustained energetic access enabled multi-decade survival after injury.',
          },
        ],
        modelCaveat:
          'Recent palynological re-analyses debate intentional flower burial vs. solitary burrowing bee pollen deposition.',
      },
      charakaReference: {
        locus: 'Cikitsāsthāna 25.40',
        sectionTitle: 'Sadyovraṇa (Traumatic Wound Care)',
        sanskritExcerpt: 'सद्योव्रण-चिकित्सा (historical care of acute trauma)',
        keyTerms: [
          {
            term: 'Ropaṇa',
            gloss: 'Classical term for botanical support of tissue recovery.',
          },
        ],
        commentary:
          'Demonstrates historical convergence between communal nursing and astringent botanical knowledge.',
      },
      literatureReview: {
        summary:
          'Osteobiographic evidence powerfully documents empathy and long-term care within Paleolithic Neanderthal communities.',
        evidenceStrength: 'Moderate',
        openQuestions: ['Bee-burrowing pollen deposition vs. intentional floral placement?'],
        citations: [],
      },
    },
  },
  {
    id: 'wood-ash-detox',
    keywords: ['ash', 'alkali', 'kshara', 'tubers', 'detox', 'राख'],
    title: 'Wood-Ash Alkaline Detoxification (Kshara)',
    shortLabel: 'Wood-Ash Detox',
    category: 'Food Chemistry & Toxicology',
    era: 'Upper Paleolithic to Classical · India & Mesoamerica',
    historyAndBehavior:
      'Steeping bitter wild yams, acorns, and grains in campfire wood ash and water rendered chemically harsh wild plants safe and palatable.',
    biologyAndZoology:
      'Expanded plant caloric reserves during lean seasons and prevented acute alkaloid bitterness and micronutrient deficiency.',
    chemistryAndGastronomy:
      'Potassium and calcium carbonates raise pH to 10–12, hydrolyzing tannins/saponins and freeing bound nicotinic acid (Vitamin B3).',
    studyPayload: {
      title: 'Campfire Wood-Ash Alkaline Leaching of Toxic Tubers',
      shortTitle: 'Ash Detox',
      siteRegion: 'Central India & Global Hearths',
      coordinates: '21.14° N, 79.09° E',
      chronology: '~25,000 BP (Comparative)',
      evidenceType: 'Experimental Food Chemistry + Ethnobotany',
      parameters: {
        temperatureC: 75,
        temperatureLabel: '70–80 °C (Ash steep)',
        phValue: 11.2,
        phRangeLabel: '10.5–11.8 (Alkaline)',
        durationHours: 12,
        durationLabel: '12 hrs alkaline soak',
        matrix: 'Dioscorea wild tubers + hardwood ash',
      },
      metrics: {
        thermalEnergy: 60,
        phTransformation: 96,
        microbialSynergy: 30,
        nutrientRetention: 84,
        textualContinuity: 92,
      },
      processingMethod: {
        samskaraClass: 'Kṣāra-Śodhana (Alkaline Purification)',
        summary:
          'High-pH wood-ash steeping neutralizes bitter glycosides and softens tough cell walls prior to rinsing.',
        steps: ['Hardwood ash collection', 'Alkaline water steeping', 'Iterative fresh-water rinsing'],
      },
      compounds: [
        {
          name: 'Niacin (Nicotinic acid)',
          chemicalClass: 'Pyridinecarboxylic acid / Vitamin B3',
          databaseSource: 'FooDB',
          databaseId: 'FDB001014',
          role: 'Released from bound grain/plant ester linkages during alkaline steeping.',
        },
        {
          name: 'Calcium',
          chemicalClass: 'Alkaline earth mineral',
          databaseSource: 'FooDB',
          databaseId: 'FDB003513',
          role: 'Mineral exchange fortifying softened starch granules.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Reduces bitter alkaloid burden while liberating bioaccessible niacin precursors for NAD+ metabolism.',
        steps: [
          {
            stage: '01 · Chemical',
            label: 'Alkaline hydrolysis',
            mechanism: 'Cleaves ester bonds sequestering nicotinic acid and softens pericarp fiber.',
          },
        ],
        modelCaveat:
          'Requires thorough post-soak rinsing to prevent caustic residual alkalinity.',
      },
      charakaReference: {
        locus: 'Vimānasthāna 1.15',
        sectionTitle: 'Kṣāra Moderation Principle',
        sanskritExcerpt: 'पिप्पली, क्षारः, लवणमिति (three substances cautioned against excess)',
        keyTerms: [
          {
            term: 'Kṣāra',
            gloss: 'Potent alkaline plant-ash extract requiring careful buffering and moderation.',
          },
        ],
        commentary:
          'Recognizes the transformative potency of ash alkali while warning against unbuffered habitual excess.',
      },
      literatureReview: {
        summary:
          'Represents a convergent chemical discovery spanning prehistoric Eurasia, South Asia, and Mesoamerica.',
        evidenceStrength: 'High',
        openQuestions: ['Which hardwood ash profiles yield optimal K:Ca leaching ratios?'],
        citations: [],
      },
    },
  },
  {
    id: 'denisovan-altitude',
    keywords: ['denisovan', 'altitude', 'epas1', 'dna', 'genetics', 'जीन'],
    title: 'Denisovan High-Altitude Gene & Bone Tools',
    shortLabel: 'Denisovan EPAS1',
    category: 'Genetics & Adaptation',
    era: '~50,000 – 160,000 BP · Denisova Cave & Tibetan Plateau',
    historyAndBehavior:
      'Crafted delicate bone needles, polished stone ornaments, and persisted in hypoxic high-altitude zones above 3,000 meters.',
    biologyAndZoology:
      'Introgressed the EPAS1 allele into modern Himalayan populations, regulating hypoxic hemoglobin responses alongside archaic South Asian ancestry signals.',
    chemistryAndGastronomy:
      'Cold-adapted high-altitude fats and fermented grains sustained thermogenesis under low ambient oxygen.',
    studyPayload: {
      title: 'Denisovan Hypoxic Adaptation & High-Altitude Lipids',
      shortTitle: 'Denisovan Altai',
      siteRegion: 'Altai Mountains & Tibetan Plateau',
      coordinates: '51.40° N, 84.68° E',
      chronology: '~50,000 BP',
      evidenceType: 'Paleogenomics + High-Altitude Physiology',
      parameters: {
        temperatureC: 5,
        temperatureLabel: '-10 to 10 °C (Alpine)',
        phValue: 6.6,
        phRangeLabel: '6.4–6.8',
        durationHours: 8,
        durationLabel: '8 hrs lipid rendering',
        matrix: 'High-altitude ungulate lipids & bone',
      },
      metrics: {
        thermalEnergy: 65,
        phTransformation: 30,
        microbialSynergy: 50,
        nutrientRetention: 90,
        textualContinuity: 70,
      },
      processingMethod: {
        samskaraClass: 'Snehana (High-Altitude Lipid Concentration)',
        summary:
          'Concentration of dense ungulate fats for cold-climate thermal insulation and energy economy.',
        steps: ['Long-bone splitting', 'Slow lipid rendering', 'Sub-zero cold caching'],
      },
      compounds: [
        {
          name: 'Oleic acid (18:1 n-9)',
          chemicalClass: 'Monounsaturated fatty acid',
          databaseSource: 'FooDB',
          databaseId: 'FDB012858',
          role: 'High-density mitochondrial fuel source in alpine cold climates.',
        },
      ],
      gutBrainPathway: {
        overview:
          'Archaic EPAS1 regulation pairs with calorie-dense nutrition to buffer hypoxic physiological strain.',
        steps: [
          {
            stage: '01 · Genetic',
            label: 'EPAS1 hypoxia regulation',
            mechanism: 'Blunts excessive hemoglobin elevation at extreme altitude.',
          },
        ],
        modelCaveat:
          'Ancient DNA links EPAS1 introgression securely; exact household lipid recipes remain inferential.',
      },
      charakaReference: {
        locus: 'Sūtrasthāna 27.56',
        sectionTitle: 'Jāṅgala & Parvata Fauna',
        sanskritExcerpt: 'पर्वतजाः प्राणाः (ecological adaptation of highland fauna)',
        keyTerms: [
          {
            term: 'Parvata',
            gloss: 'Mountainous ecological habitat shaping organismal density and constitution.',
          },
        ],
        commentary:
          'Parallels classical ecological reasoning linking high-altitude habitats with distinctive lipid profiles.',
      },
      literatureReview: {
        summary:
          'Paleogenomics reveals how archaic hominin gene flow directly shaped high-altitude human physiology.',
        evidenceStrength: 'High',
        openQuestions: ['Spatial extent of Denisovan fossil distribution across South Asia?'],
        citations: [],
      },
    },
  },
];
