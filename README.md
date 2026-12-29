# Paleo-Ayurveda Research Workstation

**Live Demo (GitHub Pages):** [https://bhuyanamitnishanka-debug.github.io/Cadence/](https://bhuyanamitnishanka-debug.github.io/Cadence/)  
**Repository:** [https://github.com/bhuyanamitnishanka-debug/Cadence](https://github.com/bhuyanamitnishanka-debug/Cadence)

A unified, multi-tab academic research workstation and scientific data visualization dashboard styled as a **Discovery Wildlife & Out-of-Africa Jungle Expedition** console. It bridges evolutionary anthropology, archaeological food-processing sites, classical South Asian *Saṃskāra* frameworks, compound identifiers (FooDB / IMPPAT), theoretical gut-brain biochemical pathways, and *Charaka Saṃhitā* textual references.

> **Research Scope Notice:** This application is intended strictly for historical, archaeological, ethnobotanical, and biochemical literature exploration. It is **not** a medical diagnosis tool, clinical decision system, or dietary prescription app.

---

## Features

- **Expedition Command Bar & Archive Sidebar**
  - Sticky top header displaying live **Archive Records** count and one-click **Export Full Archive** (JSON download).
  - Searchable left sidebar (`ArchiveSidebar`) filtering records by title, region, chronology, *Saṃskāra* class, *Charaka Saṃhitā* citation, compound name, or FooDB/IMPPAT identifier.
  - Pre-loaded with three canonical case studies (*Les Pradelles Marrow & Bark*, *Narmada Valley Fermentation*, and *Wood-Ash Alkaline Leaching*), plus any studies imported via search or JSON.

- **Evolutionary Corridor Header Banner (`MigrationHeaderBanner`)**
  - Interactive 4-node timeline connecting **Shivalik Hills, India** (*Sivapithecus & Ramapithecus*, `~12.5 – 8.5 Mya`), **East African Rift Valley** (`~300 – 70 kya`), **Narmada Valley & Bhimbetka** (`~300 – 30 kya`), and **Les Pradelles & El Sidrón** (`~57 kya`).
  - Clicking any node switches straight to the **Adimanav AI Search** hub, updates the search bar and dossier (including on repeated clicks of the same node), and smoothly scrolls into view.

- **10-Tab Multi-Hub Research Console**
  1. **Adimanav AI Search (`PaleoSearchEngine`)** — Trilingual **EN | हिन्दी | ଓଡ଼ିଆ** switcher across UI labels, search keywords, and all **11 pre-indexed offline topics** (including *Denisovan EPAS1*); 3-dimension briefs (*History & Behavior*, *Biology & Zoology*, *Chemistry & Gastronomy*); one-click **Load into 5-Pillar Archive**; two-row companion AI & digital library hub (**Copilot AI**, **Britannica AI Chatbot**, **Claude AI**, **ChatGPT**, **Britannica Encyclopedia**, **Google Scholar**, **NDLI (India)**, **Internet Archive**, **Wikipedia**, **Grokipedia**, **PubMed**, and **FooDB**); and server-side live AI synthesis via `POST /api/paleo-search` when `GEMINI_API_KEY` is configured in server secrets.
  2. **5-Pillar Deep Analysis (`FivePillarGrid`)** — Study masthead, 4-column thermal/pH/duration/compound telemetry strip, and full 5-pillar comparative breakdown (*Saṃskāra* processing method, FooDB/IMPPAT compounds, gut-brain pathway, *Charaka Saṃhitā* citation, and literature review).
  3. **Cross-Study Matrix (`CompareAllTable`)** — Side-by-side alignment of every archived record; click any study to jump to its 5-pillar view.
  4. **Biochemical Charts (`ComparativeCharts`)** — Recharts **RadarChart** (Thermal, pH Shift, Microbial, Retention, Textual indices) and interactive **BarChart** with **pH / Temp (°C) / Time (hrs)** toggles; click any bar to focus that study in the 5-pillar view.
  5. **JSON Schema Studio (`JsonImportPanel`)** — Paste a single structured JSON study object or an array of objects to validate and add new study records directly into the sidebar, 5-pillar view, matrix, and charts. Includes a **Schema guide** and **Load sample JSON** button (*Andean Freeze-Thaw Chuño Leaching*). Imported records persist in browser `localStorage` (`paleo_ayurveda_explorer_imported_v1`).
  6. **Copilot Research Search (`CopilotResearchSearch` + `ResearchEvidencePanel`)** — Bright prehistoric sunrise valley workspace with warm parchment panels, terracotta controls, and a **Pause/Resume mist** motion toggle; bilingual **English / हिन्दी** query mode; 4-tier evidence verification (**Established / Preliminary / Hypothetical / Unverified**) with a 5-step verification workflow; citation explorer; **Save to Notes** (`localStorage`); **Export Markdown** and **Export JSON**; **Transfer to 5-Pillar Archive**; and the two-row companion AI & digital archive verification links (including **Crossref**). (Uses local archive dossiers and optional `/api/paleo-search` synthesis; does not claim an authenticated Microsoft Copilot backend unless separately configured.)
  7. **Claude Research Search (`ClaudeResearchSearch`)** — Web-grounded paleoanthropology and ethnobotany synthesis via the secure server-side `POST /api/claude-search` route (powered by `ANTHROPIC_API_KEY` in server secrets—never entered or stored in the browser). Includes English/Hindi output selection, sample research questions, verified `http(s)` citation links, one-click copy, and an always-available **Open in Claude AI** deep-link button for static hosts like GitHub Pages.
  8. **ChatGPT Research Search (`ChatGPTResearchSearch`)** — Web-assisted academic synthesis through the secure server-side `POST /api/chatgpt-search` route using the OpenAI Responses API and built-in web search. Includes English/Hindi/Odia output selection, source links, copy, research-scope cautions, and an **Open in ChatGPT** fallback for static hosting. Requires `OPENAI_API_KEY` on the API server; the key is never placed in the browser.
  9. **Cadence Cinematic Intro (`CadenceCinematicIntro`)** — An animated five-chapter introduction with reduced-motion support, automatic chapter progression, pause/resume and manual navigation. It frames the research journey from ancient knowledge through archaeological evidence, biochemical analysis and multi-AI research to scientific discovery.
  10. **Documentary (`DocumentaryPlayer`) — Dedicated screening room defaulting to the bundled 12-minute *Ira of the Valley* MP4 (5.2 MB), featuring a **16-scene timestamp jump index**, an **Animated Storyboard** mode with illustrated hominin characters (Ama, Ira, father, hunters, and modern humans), local **Upload / Replace Video** (MP4/WebM with safe memory cleanup), and built-in **Web Speech API AI Voice Narration** with an **EN | हिन्दी | ଓଡ଼ିଆ** switcher, synced subtitles, **AI Voice: ON / MUTED** toggle, and automatic Hindi voice fallback when a device lacks a native Odia voice.

- **Licensing & Research Collaboration Footer**
  - Displays enterprise licensing, academic R&D collaboration, and EdTech white-labeling details with a direct email inquiry action above the preserved **Research Scope Notice**.

---

## Dual-AI & Multi-Archive System Architecture

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                 1. KNOWLEDGE INGESTION & ARCHIVE LAYER                    │
│  • 3 Canonical Case Studies + 11 Pre-Indexed Hominin & Bio-Gastronomy     │
│    Dossiers (Shivalik Sivapithecus to Les Pradelles & Wood-Ash Leaching)  │
│  • Primary Textual References: Charaka Saṃhitā (Vimāna / Sūtrasthāna)     │
│  • Cheminformatics IDs: FooDB & IMPPAT database references                │
└────────────────────────────────────┬──────────────────────────────────────┘
                                     │
                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│             2. MULTI-AI SYNTHESIS & MULTI-ARCHIVE SEARCH HUB              │
│  ┌──────────────────────────────┐   ┌──────────────────────────────────┐  │
│  │  Server-Side AI Proxies      │   │  Companion AI Deep-Link Engines  │  │
│  │  • Gemini /api/paleo-search  │   │  Copilot · Britannica AI Chatbot │  │
│  │  • Claude /api/claude-search  ·  OpenAI Responses /api/chatgpt-search │   │  Claude AI · ChatGPT             │  │
│  └──────────────────────────────┘   └──────────────────────────────────┘  │
│  Digital Libraries, Databases & Encyclopedic Verification Strip:          │
│  [Britannica Encyclopedia] · [Google Scholar] · [PubMed] · [Crossref]     │
│  [NDLI (India)] · [Internet Archive] · [Wikipedia] · [Grokipedia] · [FooDB]│
└────────────────────────────────────┬──────────────────────────────────────┘
                                     │
                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│      3. TRILINGUAL RESEARCH & DOCUMENTARY WORKSTATION (GITHUB PAGES)      │
│  • Out-of-Africa & Shivalik Hills Evolutionary Corridor Banner            │
│  • EN | हिन्दी | ଓଡ଼ିଆ Toggle in Search & Ira of the Valley Documentary    │
│  • 4-Tier Evidence Labeling + AI Voice-Narrated MP4 & SVG Storyboard      │
│  • 5-Pillar Grid, Cross-Study Matrix, Recharts Radar/Bar & JSON/MD Export │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite (`base: './'` for relative asset paths / GitHub Pages compatibility)
- **Backend Proxy:** Express (`server.ts`) with `@google/genai` server-side `/api/paleo-search` and Anthropic Messages API `/api/claude-search` proxy routes
- **Media & Speech:** Native HTML5 `<video>` (bundled *Ira of the Valley* 5.2 MB MP4 + local upload), inline 16-scene SVG animation, and browser Web Speech API (`speechSynthesis`) for EN / हिन्दी / ଓଡ଼ିଆ AI voice narration
- **Styling:** Tailwind CSS v4 (layered rainforest canopy, waterfall mist, cave basalt, and terracotta earth theme with a warm parchment & sunrise valley workspace in the Copilot Research Search tab; `IBM Plex Sans` and `IBM Plex Mono`)
- **Charts:** Recharts (`react-is` declared explicitly for clean `npm install --legacy-peer-deps` builds)
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` (no login required)

---

## Project Structure

```text
├── .github/workflows/static.yml        # Automated Vite build & GitHub Pages deployment
├── index.html                          # Entry HTML, metadata, Google Fonts (IBM Plex Sans / Mono)
├── public/assets/aistudio/             # Bundled Ira of the Valley MP4 film (5.2 MB)
├── server.ts                           # Express + Vite server (/api/paleo-search & /api/claude-search)
├── vite.config.ts                      # Vite config with relative base: './'
├── src/
│   ├── main.tsx                        # React root mount
│   ├── index.css                       # Expedition canopy tokens, parchment theme & mist animation
│   ├── types.ts                        # Case study, 5-pillar & evidence verification types
│   ├── App.tsx                         # Unified 8-tab Research Workstation & licensing footer
│   ├── assets/images/                  # Bundled prehistoric valley sunrise scenery asset
│   ├── data/
│   │   ├── caseStudies.ts              # 3 canonical case studies + sample import JSON template
│   │   ├── preIndexedTopics.ts         # 11 offline pre-indexed Paleo-Ayurveda dossiers
│   │   └── topicTranslations.ts        # Hindi & Odia translations for all 11 pre-indexed topics
│   ├── utils/
│   │   ├── importParser.ts             # JSON validation, normalization, localStorage & export helpers
│   │   └── researchExport.ts           # Structured research brief JSON & Markdown exporters
│   └── components/
│       ├── MigrationHeaderBanner.tsx   # Interactive 4-node evolutionary corridor header banner
│       ├── PaleoSearchEngine.tsx       # Trilingual search (11 topics + server AI + 2-row hub)
│       ├── CopilotResearchSearch.tsx   # Bilingual search, sunrise scenery & evidence review
│       ├── ResearchEvidencePanel.tsx   # 4-tier evidence verification & citation explorer
│       ├── ClaudeResearchSearch.tsx    # Server-proxied Claude web search + direct Claude AI link
│       ├── CadenceCinematicIntro.tsx # Animated five-chapter promotional introduction
       ├── DocumentaryPlayer.tsx       # Ira of the Valley MP4, 16-scene SVG & EN/HI/OR voiceover
│       ├── ArchiveSidebar.tsx          # Searchable left sidebar, mode toggle, mobile drawer
│       ├── FivePillarGrid.tsx          # Single-study 5-pillar comparative grid
│       ├── CompareAllTable.tsx         # Side-by-side cross-study comparative matrix
│       ├── ComparativeCharts.tsx       # RadarChart and interactive BarChart visualizations
│       └── JsonImportPanel.tsx         # Researcher JSON paste/validate/import interface
```

---

## Getting Started

```bash
npm install
npm run dev
```

For live server-side AI synthesis, configure these optional secrets in your server environment (see `.env.example` — never place API keys in browser code or commits):

- `GEMINI_API_KEY` — enables `POST /api/paleo-search` inside **Adimanav AI Search** and **Copilot Research Search**.
- `ANTHROPIC_API_KEY` — enables web-grounded answers via `POST /api/claude-search` inside **Claude Research Search**.

Without server keys configured, all 11 trilingual pre-indexed topics, the *Ira of the Valley* documentary player with AI voiceover, all external AI deep links (**Copilot**, **Britannica AI Chatbot**, **Claude AI**, **ChatGPT**), and digital library links continue to work immediately.

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Express + Vite development server on port `3000` (`tsx server.ts`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run start` | Runs the production server (`node server.ts`) |
| `npm run preview` | Serves the production build locally for inspection |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |

### Deployment (GitHub Pages)

The included `.github/workflows/static.yml` workflow builds the Vite bundle (`npm install --legacy-peer-deps && npm run build`) and deploys `./dist` directly to GitHub Pages on every push to `main`:

1. Sync/push this repository to GitHub (`main` branch).
2. In your GitHub repo, open **Settings → Pages** and confirm **Source** is set to **GitHub Actions**.
3. Wait for the **Deploy Vite app to GitHub Pages** workflow under **Actions** to turn green, then open:  
   `https://bhuyanamitnishanka-debug.github.io/Cadence/`

`vite.config.ts` sets `base: './'` so all bundled scripts, styles, and the prehistoric valley image load cleanly under the `/Cadence/` subpath.

To publish manually from a local machine instead:

```bash
npm run lint
npm run build
npx gh-pages -d dist
```

On static-only hosting (without the Express `server.ts` backend), all 11 trilingual pre-indexed dossiers, the **Copilot Research Search** tab, the **Open in Claude AI** deep link, the **Documentary** player (*Ira of the Valley* MP4 + 16-scene animated storyboard + Web Speech AI voiceover), evidence verification, charts, JSON import/export, and external academic links run directly in the browser.

---

## Evidence Verification Tiers

In the **Copilot Research Search** tab, every finding is labeled to avoid conflating hypotheses with established science:

- **Established** — Supported by peer-reviewed archaeological data or indexed FooDB/IMPPAT compound records.
- **Preliminary** — Limited sample sizes, early analytical studies, or model-assisted summaries needing source verification.
- **Hypothetical** — Plausible biochemical or gut-brain pathway models not demonstrated as clinical outcomes.
- **Unverified** — Classical textual analogies and open research questions awaiting assay or excavation evidence.

---

## JSON Import Schema

Each imported JSON object (or element in an imported JSON array) must include these required fields:

- `title` (`string`)
- `processingMethod.summary` (`string`)
- `compounds` (non-empty array of compound objects)
- `gutBrainPathway.overview` (`string`)
- `charakaReference.locus` (`string`)
- `literatureReview.summary` (`string`)

Minimal example:

```json
{
  "title": "Andean Freeze-Thaw Chuño Leaching",
  "siteRegion": "Altiplano Highlands, Peru & Bolivia",
  "coordinates": "16.29° S, 68.12° W",
  "chronology": "~3,000 BP – Contemporary",
  "parameters": {
    "temperatureC": -5,
    "temperatureLabel": "-8 to 14 °C (diurnal cycle)",
    "phValue": 6.1,
    "phRangeLabel": "5.8–6.4 (stream leach)",
    "durationHours": 120,
    "durationLabel": "5 days freeze-thaw + soak",
    "matrix": "Bitter frost-hardy Solanum tubers & glacial water"
  },
  "metrics": {
    "thermalEnergy": 12,
    "phTransformation": 48,
    "microbialSynergy": 42,
    "nutrientRetention": 86,
    "textualContinuity": 70
  },
  "processingMethod": {
    "samskaraClass": "Śīta-uṣṇa & Jala-śodhana",
    "summary": "Diurnal freeze-thaw cycling ruptures cell walls to leach glycoalkaloids while concentrating shelf-stable starch.",
    "steps": ["Nocturnal freezing", "Daytime thaw and compression", "Cold-water rinsing", "Air-drying"]
  },
  "compounds": [
    {
      "name": "Calcium",
      "chemicalClass": "Alkaline earth mineral",
      "databaseSource": "FooDB",
      "databaseId": "FDB003513",
      "role": "Concentrated on a dry-weight basis following dehydration."
    }
  ],
  "gutBrainPathway": {
    "overview": "Freeze-thaw retrogradation increases resistant starch (RS3) directed toward colonic fermentation.",
    "steps": [
      { "stage": "01 · Substrate", "label": "Solanum tubers", "mechanism": "High-glycoalkaloid starting matrix." }
    ]
  },
  "charakaReference": {
    "locus": "Vimānasthāna 1.21–22",
    "sectionTitle": "Karaṇa / Śodhana Analog",
    "commentary": "Illustrates how environmental temperature cycling modifies inherent food attributes."
  },
  "literatureReview": {
    "summary": "High-altitude cryo-engineering lowering glycoalkaloids while maintaining long-term storage stability.",
    "evidenceStrength": "Moderate",
    "openQuestions": ["How do RS3 levels differ between black chuño and water-leached tunta?"],
    "citations": []
  }
}
```
