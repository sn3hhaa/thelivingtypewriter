/**
 * Apply the files Gemini 4 Carbon returned in a saved response.
 *
 *   node scripts/gmi/apply.ts scripts/gmi/responses/<file>.md [--dry]
 *
 * Expects blocks of the form:
 *   === FILE: src/components/fish/koi.ts ===
 *   ```ts
 *   ...complete file...
 *   ```
 * Only paths under src/, scripts/rendering/ or index.html are accepted.
 * Each written file gets a provenance header naming the response it came from.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, basename } from 'node:path';

const file = process.argv[2];
const dry = process.argv.includes('--dry');
if (!file) throw new Error('usage: apply.ts <response.md> [--dry]');

const text = readFileSync(resolve(file), 'utf8');

// Which model wrote this response (from the usage ledger).
const ledger: { model: string; responseFile: string; task: string }[] = JSON.parse(readFileSync(resolve('scripts/gmi/usage-ledger.json'), 'utf8'));
const entry = ledger.find((e) => e.responseFile.endsWith(basename(file)));
const modelName = entry?.model ?? 'unknown model';
const allowed = (p: string) => /^(src\/|scripts\/rendering\/|index\.html$)/.test(p) && !p.includes('..');

// Split on `=== FILE: path ===` headers. Each section runs to the next header
// or a trailing "Notes" heading; surrounding code fences are optional.
const header = /^===\s*FILE:\s*(\S+?)\s*===\s*$/gm;
const heads = [...text.matchAll(header)];
const sections = heads.map((h, i) => {
  const start = h.index! + h[0].length;
  const end = i + 1 < heads.length ? heads[i + 1]!.index! : text.length;
  let body = text.slice(start, end);
  body = body.split(/^\s*(?:={3}\s*)?#{0,3}\s*\**Notes\**:?\s*(?:={3})?\s*$/im)[0]!; // drop a trailing notes section
  body = body.replace(/^\s*\r?\n/, '').replace(/\s+$/, '');
  body = body.replace(/^```[a-zA-Z0-9]*\r?\n/, '').replace(/\r?\n?```$/, '');
  return { path: h[1]!.replace(/^\.\//, ''), body };
});

// Guard against the failure modes seen in earlier responses (placeholders,
// non-determinism, silently dropped exports, wholesale deletions).
const force = process.argv.includes('--force');
const exportsOf = (src: string) => new Set([...src.matchAll(/export\s+(?:async\s+)?(?:function|const|let|interface|type|class)\s+(\w+)/g)].map((m) => m[1]!));
function problems(path: string, body: string): string[] {
  const out: string[] = [];
  const bad = body.match(/Math\.random|placeholder|for brevity|omitted|TODO|dummy usage|as per previous/gi);
  if (bad) out.push(`suspicious text: ${[...new Set(bad.map((b) => b.toLowerCase()))].join(', ')}`);
  // Only files the task's brief names may be written (Carbon often returns extra,
  // unrequested rewrites of shared files).
  const briefPath = entry ? resolve(`scripts/gmi/briefs/${entry.task}.md`) : '';
  const brief = briefPath && existsSync(briefPath) ? readFileSync(briefPath, 'utf8') : '';
  if (brief && !brief.includes(path) && !brief.includes(basename(path))) out.push('not named in the brief');
  if (existsSync(resolve(path))) {
    const old = readFileSync(resolve(path), 'utf8');
    const missing = [...exportsOf(old)].filter((e) => !exportsOf(body).has(e));
    if (missing.length) out.push(`drops exports: ${missing.join(', ')}`);
    const oldLines = old.split('\n').length, newLines = body.split('\n').length;
    if (newLines < oldLines * 0.55) out.push(`shrinks from ${oldLines} to ${newLines} lines`);
  }
  return out;
}

let n = 0;
let blocked = 0;
for (const s of sections) {
  const path = s.path;
  let body = s.body;
  // --only <path>: re-apply a single file from an earlier response
  const onlyIdx = process.argv.indexOf('--only');
  if (onlyIdx >= 0 && process.argv[onlyIdx + 1] !== path) continue;
  const issues = allowed(path) ? problems(path, body) : [];
  if (issues.length) {
    console.log(`${force ? 'WARN' : 'BLOCKED'} ${path}: ${issues.join('; ')}`);
    if (!force) { blocked++; continue; }
  }
  if (!allowed(path)) {
    console.log(`skip (not allowed): ${path}`);
    continue;
  }
  const tag = `Written by ${modelName} via GMI Cloud — scripts/gmi/responses/${basename(file)}`;
  if (/\.(ts|mjs|js)$/.test(path)) body = `// ${tag}\n${body}`;
  else if (/\.(glsl|vert|frag)$/.test(path)) body = `// ${tag}\n${body}`;
  console.log(`${dry ? 'would write' : 'write'}: ${path}  (${body.split('\n').length} lines)`);
  if (!dry) {
    mkdirSync(dirname(resolve(path)), { recursive: true });
    writeFileSync(resolve(path), body.endsWith('\n') ? body : body + '\n');
  }
  n++;
}
console.log(`${n} file(s) ${dry ? 'found' : 'applied'}${blocked ? `, ${blocked} blocked (re-run with --force to override)` : ''}.`);
