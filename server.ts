import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_TTL_MS = 12 * 60 * 60 * 1000;
const curatedProjectsCache = new Map<string, { data: unknown; expiresAt: number }>();

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not configured.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function classifyGeminiError(error: unknown): { status: number; message: string } {
  const rawMessage = error instanceof Error ? error.message : String(error ?? '');
  const statusProp =
    typeof error === 'object' && error !== null && 'status' in error
      ? Number((error as { status?: unknown }).status)
      : NaN;

  if (
    statusProp === 429 ||
    rawMessage.includes('429') ||
    rawMessage.includes('RESOURCE_EXHAUSTED')
  ) {
    return {
      status: 429,
      message:
        'Gemini API quota exceeded. Upgrade to a paid tier or select a billing-enabled API key in Settings > Secrets.',
    };
  }

  if (
    statusProp === 403 ||
    statusProp === 400 ||
    rawMessage.includes('PERMISSION_DENIED') ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('GEMINI_API_KEY')
  ) {
    return {
      status: statusProp === 403 ? 403 : 400,
      message:
        'Please check or select a valid Gemini API key in Settings > Secrets.',
    };
  }

  if (statusProp === 404 || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'Requested Gemini model is unavailable.',
    };
  }

  return {
    status: 500,
    message: rawMessage || 'Unexpected upstream AI service error.',
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.post('/api/projects/curate', async (req: Request, res: Response) => {
    try {
      const { repos } = req.body as {
        repos?: Array<{ name?: string; description?: string | null }>;
      };

      if (!Array.isArray(repos) || repos.length === 0) {
        res.status(400).json({ error: 'Repositories list is required.' });
        return;
      }

      const normalizedRepos = repos.map((r) => ({
        name: r.name ?? '',
        desc: r.description ?? null,
      }));
      const cacheKey = JSON.stringify(normalizedRepos);
      const cached = curatedProjectsCache.get(cacheKey);
      if (cached && cached.expiresAt > Date.now()) {
        res.json(cached.data);
        return;
      }

      const ai = getGenAIClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Highlight my 3 most technical software repositories from this list for a professional portfolio. Categorize each strictly as one of "Flutter", "Realtime", or "Full-Stack", and include 3 concise engineering highlights per project. Repos: ${JSON.stringify(
          normalizedRepos
        )}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    platform: { type: Type.STRING },
                    category: {
                      type: Type.STRING,
                      enum: ['Flutter', 'Realtime', 'Full-Stack'],
                    },
                    description: { type: Type.STRING },
                    highlights: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                    link: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'Empty response from AI model.' });
        return;
      }

      const data = JSON.parse(text);
      curatedProjectsCache.set(cacheKey, {
        data,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      res.json(data);
    } catch (error) {
      const classified = classifyGeminiError(error);
      if (classified.status >= 500) {
        console.error('Projects curate API error:', error);
      } else {
        console.warn(`Projects curate API (${classified.status}): ${classified.message}`);
      }
      res.status(classified.status).json({ error: classified.message });
    }
  });

  app.post('/api/contact/ack', async (req: Request, res: Response) => {
    try {
      const { name, message } = req.body as { name?: string; message?: string };
      if (!name || !message) {
        res.status(400).json({ error: 'Name and message are required.' });
        return;
      }

      const ai = getGenAIClient();
      const aiResult = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `A visitor named ${name} sent this message: "${message}". Act as Bijin's virtual assistant. Write a 1-sentence, warm, professional acknowledgment starting with "Thanks for reaching out, ${name}!"`,
        config: {
          systemInstruction:
            "You are a professional but friendly AI assistant for Bijin's developer portfolio. Keep responses concise.",
        },
      });

      res.json({
        reply: aiResult.text?.trim() || "Message received! I've notified Bijin.",
      });
    } catch (error) {
      const classified = classifyGeminiError(error);
      if (classified.status >= 500) {
        console.error('Contact ack API error:', error);
      } else {
        console.warn(`Contact ack API (${classified.status}): ${classified.message}`);
      }
      res.status(classified.status).json({ error: classified.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${port}`);
  });
}

startServer();
