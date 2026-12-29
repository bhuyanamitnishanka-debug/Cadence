# Paleo-Ayurveda Bio-Gastronomy Explorer

A single-page, dark-slate academic research archive and scientific data visualization dashboard comparing Paleolithic archaeological food-processing sites, classical South Asian *Saṃskāra* frameworks, compound identifiers (FooDB / IMPPAT), theoretical gut-brain biochemical pathways, and *Charaka Saṃhitā* textual references.

> **Research Scope Notice:** This application is intended strictly for historical, archaeological, ethnobotanical, and biochemical literature exploration. It is **not** a medical diagnosis tool, clinical decision system, or dietary prescription app.

---

## Features

- **Left Archive Sidebar**
  - Switch between **Single study** inspection and **Compare all** cross-study matrix mode.
  - Filter archived records by title, region, chronology, *Saṃskāra* class, *Charaka Saṃhitā* citation, compound name, or FooDB/IMPPAT identifier.
  - Includes three pre-loaded canonical case studies:
    1. **Les Pradelles Marrow & Bark** — Marillac-le-Franc, Charente, France (`~57,000 BP`, Quina Mousterian)
    2. **Narmada Valley Fermentation** — Narmada Basin, Madhya Pradesh, India (`Holocene – Classical Continuum`)
    3. **Wood-Ash Alkaline Leaching** — Comparative South Asia & Mesoamerica (`Pre-modern – Classical Continuum`)
  - Displays user-imported records with an **Imported** indicator and one-click removal.

- **5-Pillar Comparative Grid**
  1. **Processing Method (*Saṃskāra*)** — Classification, workflow steps, matrix, thermal regime, pH window, and duration.
  2. **Phytochemical & Nutrient Compounds (IMPPAT / FooDB)** — Structured table with compound name, chemical class, monospace database ID, and analytical role.
  3. **Gut-Brain Biochemical Pathway** — Ordered cascade model with explicit epistemic caveats.
  4. **Charaka Saṃhitā Reference** — Exact chapter/verse locus, transliterated excerpt, key term glosses, and philological commentary.
  5. **Literature Review Summary** — Evidence rating, synthesis, peer-reviewed primary citations, and open research questions.

- **Comparative Data Visualizations**
  - **Comparative Processing Indices** (Radar Chart) comparing Thermal, pH Shift, Microbial, Retention, and Textual indices across all loaded studies.
  - **Physical Parameter Comparison** (Bar Chart) with interactive toggles for **pH**, **Temp (°C)**, and **Time (hrs)**; click any bar to focus that study.

- **JSON Research Study Importer & Archive Export**
  - Paste a single structured JSON study object or an array of objects to validate and render new study cards directly into the sidebar, 5-pillar grid, and charts.
  - Includes a built-in **Schema guide** and **Load sample JSON** button (pre-loaded with *Andean Freeze-Thaw Chuño Leaching*).
  - Imported records persist locally in browser `localStorage` (`paleo_ayurveda_explorer_imported_v1`).
  - Export the full archive anytime via **Export Archive** in the header.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (dark-slate obsidian palette with `IBM Plex Sans` and `IBM Plex Mono`)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` (no backend or login required)

---

## Project Structure

```text
├── index.html                        # Entry HTML, metadata, Google Fonts (IBM Plex Sans / Mono)
├── src/
│   ├── main.tsx                      # React root mount
│   ├── index.css                     # Tailwind v4 theme tokens and dark-slate academic styling
│   ├── types.ts                      # TypeScript interfaces for case studies & 5-pillar schema
│   ├── App.tsx                       # Main split console, sidebar state, view switching, header
│   ├── data/
│   │   └── caseStudies.ts            # 3 canonical case studies + sample import JSON template
│   ├── utils/
│   │   └── importParser.ts           # JSON validation, normalization, localStorage & export helpers
│   └── components/
│       ├── ArchiveSidebar.tsx        # Searchable left sidebar, mode toggle, mobile drawer
│       ├── FivePillarGrid.tsx        # Single-study 5-pillar comparative grid
│       ├── CompareAllTable.tsx       # Side-by-side cross-study comparative matrix
│       ├── ComparativeCharts.tsx     # RadarChart and interactive BarChart visualizations
│       └── JsonImportPanel.tsx       # Researcher JSON paste/validate/import interface
```

---

## Getting Started

```bash
npm install
npm run dev
```

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for inspection |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |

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
