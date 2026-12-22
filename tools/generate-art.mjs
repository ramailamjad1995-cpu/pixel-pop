#!/usr/bin/env node
// Generate level art with the OpenAI Images API.
//
//   OPENAI_API_KEY=sk-... node tools/generate-art.mjs marina-dusk "a marina with white sailboats at dusk"
//
// Writes art/<name>.png and prints the LEVELS line to paste into index.html.
// Optional: OPENAI_IMAGE_MODEL (default gpt-image-1), QUALITY (low | medium | high, default high).
import { writeFile, mkdir } from 'node:fs/promises';

const STYLE = 'Square 1:1 illustration in a bright 1980s Japanese city-pop poster style: flat, clean ' +
  'airbrushed colour fields with crisp hard-edged shadows; saturated cerulean sky with large rounded ' +
  'cumulus clouds; strong simple shapes; a limited palette of 6-8 bold colours; sunny high-contrast ' +
  'light. No people, no text, no logos, no signatures, no borders. Subject: ';

const [name, ...words] = process.argv.slice(2);
const subject = words.join(' ');
if (!name || !subject || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: node tools/generate-art.mjs <name-with-dashes> "<subject>"');
  process.exit(1);
}
const key = process.env.OPENAI_API_KEY;
if (!key) { console.error('Set OPENAI_API_KEY first (from platform.openai.com > API keys).'); process.exit(1); }

const model = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1';
const prompt = STYLE + subject;
console.log(`Generating ${name} with ${model}...`);
const res = await fetch('https://api.openai.com/v1/images/generations', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ model, prompt, size: '1024x1024', quality: process.env.QUALITY || 'high', n: 1 }),
});
const json = await res.json();
if (!res.ok) { console.error('OpenAI error:', json.error?.message || res.status); process.exit(1); }
const b64 = json.data?.[0]?.b64_json;
if (!b64) { console.error('No image in the response.'); process.exit(1); }

await mkdir('art', { recursive: true });
const file = `art/${name}.png`;
await writeFile(file, Buffer.from(b64, 'base64'));
console.log(`Saved ${file}`);
console.log('\nAdd to LEVELS in index.html:');
console.log(`  { name:'${name.replace(/-/g, ' ').toUpperCase()}', img:'${file}', cover:14, colors:7, cols:3, chunk:[12,15], dock:5, jitter:1 },`);
console.log(`\nAdd to the table in art/README.md:\n| ${file} | ${prompt.replace(/\|/g, '/')} | ${new Date().toISOString().slice(0, 10)} |`);
