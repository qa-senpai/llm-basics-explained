import { google } from '@ai-sdk/google';
import { createOllama } from 'ollama-ai-provider-v2';
import { generateText } from 'ai';

//OpenAI
// https://developers.openai.com/api/docs/pricing?latest-pricing=standard

//Claude
//https://platform.claude.com/docs/en/about-claude/pricing

//Gemini
//https://ai.google.dev/gemini-api/docs/pricing

const ollama = createOllama();

async function runGoogle() {
  const { text, usage, totalUsage } = await generateText({
    model: google('gemini-2.5-flash'),
    prompt: 'Write a vegetarian lasagna recipe for 4 people.',
  });

  console.log('--- Google ---');
  console.log(text);
  console.log(usage);
  console.log(totalUsage);
}

async function runOllama() {
  const { text, usage, totalUsage } = await generateText({
    model: ollama('qwen3'),
    prompt: 'Write a vegetarian lasagna recipe for 4 people.',
  });

  console.log('--- Ollama ---');
  console.log(text);
  console.log(usage);
  console.log(totalUsage);
}

runGoogle();
runOllama();
