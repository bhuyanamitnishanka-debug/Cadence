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

const CLAUDE_SYSTEM_PROMPT =
  'You are a research assistant for paleoanthropology, archaeology, ethnobotany, food chemistry and Ayurvedic textual studies. Search the web before answering. Label each finding Established, Preliminary, Hypothetical or Unverified. Never invent citations or database IDs. This is literature research, not medical advice.';

const ALLOWED_CLAUDE_LANGUAGES = new Set(['English', 'Hindi']);

function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

app.post('/api/claude-search', async (req, res) => {
  const rawQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  const rawLanguage = typeof req.body?.language === 'string' ? req.body.language.trim() : 'English';

  if (!rawQuery) {
    res.status(400).json({ error: 'Enter a research question before searching.' });
    return;
  }
  if (rawQuery.length > 1500) {
    res.status(400).json({ error: 'Research question must be 1,500 characters or fewer.' });
    return;
  }

  const language = ALLOWED_CLAUDE_LANGUAGES.has(rawLanguage) ? rawLanguage : 'English';
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();

  if (!apiKey) {
    res.status(503).json({
      error:
        'Live Claude search requires ANTHROPIC_API_KEY configured in server secrets. You can use the "Open in Claude AI" button below in the meantime.',
    });
    return;
  }

  try {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5-6',
        max_tokens: 4096,
        system: `${CLAUDE_SYSTEM_PROMPT} Answer in ${language}.`,
        messages: [{ role: 'user', content: rawQuery }],
        tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 5 }],
      }),
      signal: AbortSignal.timeout(45_000),
    });

    const data = (await upstream.json().catch(() => null)) as {
      error?: { message?: string };
      stop_reason?: string;
      content?: Array<{
        type?: string;
        text?: string;
        citations?: Array<{ url?: string; title?: string }>;
      }>;
    } | null;

    if (!upstream.ok) {
      const safeStatus = upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502;
      console.error('Upstream error in /api/claude-search:', upstream.status, data?.error?.message ?? 'Unknown');
      res.status(safeStatus).json({
        error: `Claude API request failed (${upstream.status}). Check your server API key and try again.`,
      });
      return;
    }

    const found = new Map<string, string>();
    let text = '';
    for (const block of Array.isArray(data?.content) ? data.content : []) {
      if (block.type !== 'text' || typeof block.text !== 'string') continue;
      text += block.text;
      for (const citation of Array.isArray(block.citations) ? block.citations : []) {
        if (typeof citation.url === 'string' && isSafeHttpUrl(citation.url)) {
          const title = typeof citation.title === 'string' && citation.title.trim()
            ? citation.title.trim()
            : citation.url;
          found.set(citation.url, title);
        }
      }
    }

    const incomplete =
      data?.stop_reason === 'max_tokens' || data?.stop_reason === 'pause_turn';

    res.json({
      answer: text.trim() || 'No answer returned. Try rephrasing the question.',
      sources: Array.from(found, ([url, title]) => ({ url, title })),
      incomplete,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach Claude API.';
    console.error('Error in /api/claude-search:', message);
    res.status(502).json({
      error: 'Could not reach the Claude API from the server. Please try again later.',
    });
  }
});


const CHATGPT_SYSTEM_PROMPT =
  'You are a careful academic research assistant for paleoanthropology, archaeology, ethnobotany, food chemistry, and South Asian textual studies. Use web search for current or source-specific claims. Distinguish Established, Preliminary, Hypothetical, and Unverified findings. Never invent citations, quotations, or database identifiers. Explain uncertainty and link claims to retrieved sources. This is historical and literature research, not medical advice.';

const ALLOWED_CHATGPT_LANGUAGES = new Set(['English', 'Hindi', 'Odia']);

app.post('/api/chatgpt-search', async (req, res) => {
  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  const rawLanguage = typeof req.body?.language === 'string' ? req.body.language.trim() : 'English';
  if (!query) { res.status(400).json({ error: 'Enter a research question before searching.' }); return; }
  if (query.length > 1500) { res.status(400).json({ error: 'Research question must be 1,500 characters or fewer.' }); return; }
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({ error: 'Live ChatGPT search requires OPENAI_API_KEY in the server environment. GitHub Pages cannot store this secret; use Open in ChatGPT or deploy the API proxy on a server.' });
    return;
  }
  const language = ALLOWED_CHATGPT_LANGUAGES.has(rawLanguage) ? rawLanguage : 'English';
  try {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + apiKey },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-6.2-sol',
        instructions: CHATGPT_SYSTEM_PROMPT + ' Answer in ' + language + '. Provide concise sections and inline source references where possible.',
        input: query,
        tools: [{ type: 'web_search' }],
        store: false,
        max_output_tokens: 2200
      }),
      signal: AbortSignal.timeout(60000)
    });
    const data = await upstream.json().catch(() => null) as {
      error?: { message?: string };
      output?: Array<{ type?: string; content?: Array<{ type?: string; text?: string; annotations?: Array<{ type?: string; url?: string; title?: string }> }> }>;
      output_text?: string;
    } | null;
    if (!upstream.ok) {
      console.error('OpenAI API error in /api/chatgpt-search:', upstream.status, data?.error?.message || 'Unknown');
      res.status(upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502).json({ error: 'ChatGPT API request failed (' + upstream.status + '). Check the server API key, model access, and API billing.' });
      return;
    }
    let answer = typeof data?.output_text === 'string' ? data.output_text : '';
    const sourceMap = new Map<string, string>();
    for (const item of Array.isArray(data?.output) ? data.output : []) {
      if (item.type !== 'message') continue;
      for (const block of Array.isArray(item.content) ? item.content : []) {
        if (block.type === 'output_text' && !answer && typeof block.text === 'string') answer = block.text;
        for (const annotation of Array.isArray(block.annotations) ? block.annotations : []) {
          if (annotation.type === 'url_citation' && typeof annotation.url === 'string' && isSafeHttpUrl(annotation.url)) {
            sourceMap.set(annotation.url, typeof annotation.title === 'string' && annotation.title.trim() ? annotation.title.trim() : annotation.url);
          }
        }
      }
    }
    res.json({ answer: answer.trim() || 'No answer returned. Try rephrasing the question.', sources: Array.from(sourceMap, ([url, title]) => ({ url, title })) });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach OpenAI API.';
    console.error('Error in /api/chatgpt-search:', message);
    res.status(502).json({ error: 'Could not reach the OpenAI API from the server. Please try again later.' });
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
