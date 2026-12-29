import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

const STUDY_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    topicSummary: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        category: { type: 'string' },
        era: { type: 'string' },
        historyAndBehavior: { type: 'string' },
        biologyAndZoology: { type: 'string' },
        chemistryAndGastronomy: { type: 'string' },
      },
      required: [
        'title',
        'category',
        'era',
        'historyAndBehavior',
        'biologyAndZoology',
        'chemistryAndGastronomy',
      ],
    },
    study: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        shortTitle: { type: 'string' },
        siteRegion: { type: 'string' },
        coordinates: { type: 'string' },
        chronology: { type: 'string' },
        evidenceType: { type: 'string' },
        parameters: {
          type: 'object',
          properties: {
            temperatureC: { type: 'number' },
            temperatureLabel: { type: 'string' },
            phValue: { type: 'number' },
            phRangeLabel: { type: 'string' },
            durationHours: { type: 'number' },
            durationLabel: { type: 'string' },
            matrix: { type: 'string' },
          },
          required: [
            'temperatureC',
            'temperatureLabel',
            'phValue',
            'phRangeLabel',
            'durationHours',
            'durationLabel',
            'matrix',
          ],
        },
        metrics: {
          type: 'object',
          properties: {
            thermalEnergy: { type: 'number' },
            phTransformation: { type: 'number' },
            microbialSynergy: { type: 'number' },
            nutrientRetention: { type: 'number' },
            textualContinuity: { type: 'number' },
          },
          required: [
            'thermalEnergy',
            'phTransformation',
            'microbialSynergy',
            'nutrientRetention',
            'textualContinuity',
          ],
        },
        processingMethod: {
          type: 'object',
          properties: {
            samskaraClass: { type: 'string' },
            summary: { type: 'string' },
            steps: { type: 'array', items: { type: 'string' } },
          },
          required: ['samskaraClass', 'summary', 'steps'],
        },
        compounds: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              chemicalClass: { type: 'string' },
              databaseSource: { type: 'string' },
              databaseId: { type: 'string' },
              role: { type: 'string' },
              abundanceNote: { type: 'string' },
            },
            required: ['name', 'chemicalClass', 'databaseSource', 'databaseId', 'role'],
          },
        },
        gutBrainPathway: {
          type: 'object',
          properties: {
            overview: { type: 'string' },
            steps: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  stage: { type: 'string' },
                  label: { type: 'string' },
                  mechanism: { type: 'string' },
                },
                required: ['stage', 'label', 'mechanism'],
              },
            },
            modelCaveat: { type: 'string' },
          },
          required: ['overview', 'steps', 'modelCaveat'],
        },
        charakaReference: {
          type: 'object',
          properties: {
            locus: { type: 'string' },
            sectionTitle: { type: 'string' },
            sanskritExcerpt: { type: 'string' },
            keyTerms: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  term: { type: 'string' },
                  gloss: { type: 'string' },
                },
                required: ['term', 'gloss'],
              },
            },
            commentary: { type: 'string' },
          },
          required: ['locus', 'sectionTitle', 'sanskritExcerpt', 'keyTerms', 'commentary'],
        },
        literatureReview: {
          type: 'object',
          properties: {
            summary: { type: 'string' },
            evidenceStrength: { type: 'string' },
            openQuestions: { type: 'array', items: { type: 'string' } },
            citations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  authors: { type: 'string' },
                  year: { type: 'string' },
                  title: { type: 'string' },
                  journal: { type: 'string' },
                  focus: { type: 'string' },
                },
                required: ['authors', 'year', 'title', 'journal', 'focus'],
              },
            },
          },
          required: ['summary', 'evidenceStrength', 'openQuestions', 'citations'],
        },
      },
      required: [
        'title',
        'shortTitle',
        'siteRegion',
        'coordinates',
        'chronology',
        'evidenceType',
        'parameters',
        'metrics',
        'processingMethod',
        'compounds',
        'gutBrainPathway',
        'charakaReference',
        'literatureReview',
      ],
    },
  },
  required: ['topicSummary', 'study'],
};

app.post('/api/paleo-search', async (req, res) => {
  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  if (!query) {
    res.status(400).json({ error: 'Please enter a search topic.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error:
        'Live AI synthesis requires GEMINI_API_KEY configured in the server environment. You can still browse all 11 pre-indexed topics offline.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'You are an academic Paleo-Anthropology, Evolutionary Biology, Zoology, Ethnobotany, and Ayurvedic Bio-Gastronomy research assistant. Never provide medical advice or clinical diagnoses—frame all content strictly as historical, archaeological, and biochemical literature synthesis. Return strictly accurate, scholarly JSON matching the requested schema. Use realistic FooDB/IMPPAT identifier formats and mark uncertain database IDs or theoretical mechanisms explicitly as exploratory. Set evidenceStrength to exactly one of: "High", "Moderate", or "Exploratory". Set databaseSource to "FooDB", "IMPPAT", or "FooDB / IMPPAT".',
      input: `Synthesize a structured 3-dimension research brief and 5-pillar comparative case study for: "${query}".`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: STUDY_RESPONSE_SCHEMA,
      },
    });

    const jsonStr = interaction.output_text?.trim();
    if (!jsonStr) {
      res.status(502).json({ error: 'No structured output returned by the model.' });
      return;
    }

    const parsed = JSON.parse(jsonStr);
    res.json(parsed);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach AI research service.';
    console.error('Error in /api/paleo-search:', message);
    res.status(500).json({
      error:
        'Live AI synthesis failed. Verify your server API key or explore the 11 pre-indexed expedition topics below.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
