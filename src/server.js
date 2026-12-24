import 'dotenv/config';
import fs from 'node:fs';
import express from 'express';
import OpenAI from 'openai';
import { createMotoSol } from './motosol.js';

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('OPENAI_API_KEY is required');
  process.exit(1);
}

const contextPath = process.env.MOTOSOL_CONTEXT_FILE || 'motosol-context.txt';
const companyContext = fs.existsSync(contextPath)
  ? fs.readFileSync(contextPath, 'utf8')
  : '';

const openai = new OpenAI({ apiKey });
const chat = createMotoSol(openai, { companyContext });

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

app.get('/health', (_request, response) => {
  response.json({ status: 'ok', service: 'MotoSol' });
});

app.post('/v1/chat', async (request, response) => {
  try {
    const result = await chat(request.body?.messages);
    response.json(result);
  } catch (error) {
    if (error instanceof TypeError || error instanceof RangeError) {
      response.status(400).json({ error: error.message });
      return;
    }

    console.error(error);
    response.status(502).json({ error: 'MotoSol could not complete the request' });
  }
});

const port = Number.parseInt(process.env.PORT || '3000', 10);
app.listen(port, () => {
  console.log(`MotoSol listening on http://localhost:${port}`);
});
