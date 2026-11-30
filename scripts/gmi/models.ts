/**
 * Verifies the GMI connection and searches the live model catalogue for this key.
 * Uses GET /v1/models only (no inference, not billed).
 *
 *   node scripts/gmi/models.ts            # Gemini 4 Carbon / Gemini / audio matches
 *   node scripts/gmi/models.ts --all      # every model ID
 */
import { listModels, loadConfig } from './client.ts';

const cfg = loadConfig();
console.log(`Base URL : ${cfg.baseUrl}`);
console.log(`API key  : present (${cfg.apiKey.length} chars, not shown)`);

const models = await listModels(cfg);
console.log(`Auth     : OK. ${models.length} models visible to this key.\n`);

const ids = models.map((m) => m.id).sort();
if (process.argv.includes('--all')) {
  for (const id of ids) console.log(id);
} else {
  const show = (title: string, re: RegExp) => {
    const hits = models.filter((m) => re.test(m.id));
    console.log(`── ${title} (${hits.length})`);
    for (const m of hits) console.log(JSON.stringify(m));
    console.log();
  };
  show('Gemini 4 Carbon', /gemini-4-carbon/i);
  show('Gemini', /gemini/i);
  show('Audio / sound effects', /audio|sound|sfx|foley|stable-audio|elevenlabs|mmaudio|ambien/i);
}
