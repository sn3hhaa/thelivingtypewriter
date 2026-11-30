/**
 * Send a focused build task to Gemini 4 Carbon through GMI Cloud.
 * BILLED: every call is appended to usage-ledger.json and refused if it
 * would push the ledger past the approved budget.
 *
 *   node scripts/gmi/review.ts --task koi-and-plants \
 *     --brief scripts/gmi/briefs/03-life.md \
 *     --files src/scene/layout.ts,src/animation/loop.ts \
 *     [--images assets/reference/reference.jpg,output/stills/full_t0.00.png] \
 *     [--max-tokens 30000]
 *
 * The full response is saved to scripts/gmi/responses/<timestamp>-<task>.md.
 * Code it returns in `=== FILE: path ===` blocks is applied with apply.ts.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import { chat, chatStream, respond, loadConfig, type ChatMessage, type ContentPart } from './client.ts';

/**
 * List prices verified 2026-11-30 from GET /v1/models (pricing.prompt / pricing.completion).
 * Budgeting always uses list price; any discount shown by GMI is ignored until confirmed.
 */
const PRICES: Record<string, { in: number; out: number }> = {
  'google/gemini-4-carbon': { in: 4.0 / 1e6, out: 20.0 / 1e6 },
};
const BUDGET_USD = 21.0; // raised by the user on 2026-11-30 ($2.00 -> $3.50 -> $6.00 -> $16.00 -> $21.00)

const LEDGER = resolve('scripts/gmi/usage-ledger.json');

interface LedgerEntry {
  timestamp: string;
  model: string;
  task: string;
  files: string[];
  images: string[];
  inputTokens: number;
  outputTokens: number;
  estimatedCostUsd: number;
  actualCostUsd: number | null;
  responseId: string;
  responseFile: string;
}

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}
const list = (s?: string) => (s ?? '').split(',').map((x) => x.trim()).filter(Boolean);

const task = arg('task') ?? 'task';
const briefPath = arg('brief');
const files = list(arg('files'));
const images = list(arg('images'));
const maxTokens = Number(arg('max-tokens') ?? 8000);
if (!briefPath) throw new Error('--brief <file> is required');

const brief = readFileSync(resolve(briefPath), 'utf8');
const contract = existsSync(resolve('scripts/gmi/briefs/00-contract.md')) ? readFileSync(resolve('scripts/gmi/briefs/00-contract.md'), 'utf8') : '';

const ledger: LedgerEntry[] = existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, 'utf8')) : [];
const spent = ledger.reduce((s, e) => s + e.estimatedCostUsd, 0);

const fileBlocks = files.map((f) => `=== FILE: ${f} ===\n${readFileSync(resolve(f), 'utf8')}`).join('\n\n');
const text = `${contract}\n\n${brief}\n\n# Current source files\n\n${fileBlocks}`;

const parts: ContentPart[] = [{ type: 'text', text }];
for (const img of images) {
  const mime = extname(img).toLowerCase() === '.png' ? 'image/png' : 'image/jpeg';
  parts.push({ type: 'image_url', image_url: { url: `data:${mime};base64,${readFileSync(resolve(img)).toString('base64')}` } });
}

// Pre-flight estimate (≈4 chars/token, ~1300 tokens/image) so the budget is checked before sending.
const estIn = Math.ceil(text.length / 4) + images.length * 1300 + 300;
const cfg = loadConfig();
// --model overrides GMI_MODEL_ID (e.g. --model google/gemini-4-carbon)
const model = arg('model') ?? cfg.modelId ?? 'google/gemini-4-carbon';
const price = PRICES[model];
if (!price) throw new Error(`No verified price for ${model}; add it to PRICES first.`);
console.log(`model: ${model}  ($${(price.in * 1e6).toFixed(2)} in / $${(price.out * 1e6).toFixed(2)} out per 1M)`);
const worst = estIn * price.in + maxTokens * price.out;
console.log(`task=${task}  files=${files.length}  images=${images.length}  ~${estIn} input tokens  max ${maxTokens} output`);
console.log(`ledger so far: $${spent.toFixed(4)}  worst case this call: $${worst.toFixed(4)}  budget: $${BUDGET_USD}`);
if (spent + worst > BUDGET_USD) throw new Error('Refusing: this call could exceed the approved budget.');

const messages: ChatMessage[] = [
  {
    role: 'system',
    content:
      'You are the lead graphics programmer on a Three.js (r187, WebGL2) + TypeScript project that renders an offline, ' +
      'deterministic, seamlessly looping animation. You write complete, compiling, production-quality files. ' +
      'Follow the project contract exactly. Output every file you create or change as a block starting with a line ' +
      '`=== FILE: <relative path> ===` followed by one fenced code block containing the COMPLETE file. No partial files, no diffs.',
  },
  { role: 'user', content: images.length ? parts : text },
];

const t0 = Date.now();
const route = arg('route') ?? 'stream';
console.log(`route: ${route === 'responses' ? 'POST /v1/responses' : route === 'chat' ? 'POST /v1/chat/completions' : 'POST /v1/chat/completions (stream)'}`);
const call = route === 'responses' ? respond : route === 'chat' ? chat : chatStream;
// Retry only on transient capacity errors (503 no_capacity); unbilled when they fail.
// --patience <minutes>: keep retrying capacity errors until the deadline (default ~5.5 min).
const patienceMs = Number(arg('patience') ?? 0) * 60_000;
const deadline = Date.now() + patienceMs;
const waits = [20, 40, 60, 90, 120];
let res: Awaited<ReturnType<typeof call>> | undefined;
for (let attempt = 0; ; attempt++) {
  try {
    res = await call(cfg, messages, { model, maxTokens, temperature: 0.4 });
    break;
  } catch (e) {
    const msg = String((e as Error).message);
    const transient = msg.includes('no_capacity') || msg.includes('no eligible worker');
    const wait = waits[Math.min(attempt, waits.length - 1)]!;
    const outOfTime = patienceMs > 0 ? Date.now() + wait * 1000 > deadline : attempt >= waits.length;
    if (!transient || outOfTime) throw e;
    console.log(`${new Date().toLocaleTimeString()} attempt ${attempt + 1}: no capacity, retrying in ${wait}s`);
    await new Promise((r) => setTimeout(r, wait * 1000));
  }
}
if (!res) throw new Error('unreachable');
const secs = (Date.now() - t0) / 1000;

const inTok = Number(res.usage.prompt_tokens ?? 0);
const outTok = Number(res.usage.completion_tokens ?? 0);
const cost = inTok * price.in + outTok * price.out;

const outDir = resolve('scripts/gmi/responses');
mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString();
const outFile = join(outDir, `${stamp.replace(/[:.]/g, '-')}-${task}.md`);
writeFileSync(outFile, res.content);
writeFileSync(outFile.replace(/\.md$/, '.raw.json'), JSON.stringify({ id: res.id, model: res.model, usage: res.usage, raw: res.raw }, null, 2));

// Re-read just before writing so parallel runs don't overwrite each other's entries.
const latest: LedgerEntry[] = existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, 'utf8')) : [];
ledger.length = 0;
ledger.push(...latest);
ledger.push({
  timestamp: stamp,
  model: res.model,
  task,
  files,
  images,
  inputTokens: inTok,
  outputTokens: outTok,
  estimatedCostUsd: Number(cost.toFixed(6)),
  actualCostUsd: null,
  responseId: res.id,
  responseFile: outFile.replace(resolve('.') + (process.platform === 'win32' ? '\\' : '/'), '').replace(/\\/g, '/'),
});
writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + '\n');

console.log(`model=${res.model}  ${secs.toFixed(1)}s  in=${inTok} out=${outTok}  cost=$${cost.toFixed(4)}`);
console.log(`usage=${JSON.stringify(res.usage)}`);
console.log(`ledger total: $${(spent + cost).toFixed(4)} / $${BUDGET_USD}`);
console.log(`response saved: ${outFile}`);
const rawAny = res.raw as { choices?: { finish_reason?: string }[]; status?: string; incomplete_details?: unknown };
const finish = rawAny.choices?.[0]?.finish_reason ?? `${rawAny.status ?? '?'} ${rawAny.incomplete_details ? JSON.stringify(rawAny.incomplete_details) : ''}`;
console.log(`finish_reason=${finish}`);
