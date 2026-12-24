import 'dotenv/config';
import fs from 'node:fs';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import OpenAI from 'openai';
import { createMotoSol } from './motosol.js';

if (!process.env.OPENAI_API_KEY) {
  console.error('OPENAI_API_KEY is required');
  process.exit(1);
}

const contextPath = process.env.MOTOSOL_CONTEXT_FILE || 'motosol-context.txt';
const companyContext = fs.existsSync(contextPath)
  ? fs.readFileSync(contextPath, 'utf8')
  : '';

const chat = createMotoSol(new OpenAI({ apiKey: process.env.OPENAI_API_KEY }), {
  companyContext,
});
const messages = [];
const rl = readline.createInterface({ input, output });

console.log('MotoSol is ready. Type "exit" to leave.');

while (true) {
  const userText = await rl.question('You: ');
  if (['exit', 'quit'].includes(userText.trim().toLowerCase())) break;

  try {
    messages.push({ role: 'user', content: userText });
    const result = await chat(messages);
    messages.push({ role: 'assistant', content: result.text });
    console.log(`MotoSol: ${result.text}`);
  } catch (error) {
    console.error(`MotoSol: ${error.message}`);
  }
}

rl.close();
