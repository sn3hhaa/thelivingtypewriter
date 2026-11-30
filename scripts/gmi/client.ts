/**
 * Minimal GMI Cloud client for local development scripts.
 *
 * - Reads GMI_API_KEY / GMI_BASE_URL / GMI_MODEL_ID from `.env` (never logged).
 * - OpenAI-compatible API, as documented at
 *   https://docs.gmicloud.ai/inference-engine/api-reference/llm-api-reference
 * - The rendered film never depends on this module.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** Documented base URL (docs.gmicloud.ai quickstart + LLM API reference). */
export const DEFAULT_BASE_URL = 'https://api.gmi-serving.com/v1';

export interface GmiConfig {
  apiKey: string;
  baseUrl: string;
  modelId: string | undefined;
}

export function loadConfig(): GmiConfig {
  const envPath = resolve(process.cwd(), '.env');
  if (existsSync(envPath)) process.loadEnvFile(envPath);

  const apiKey = (process.env.GMI_API_KEY ?? '').trim();
  if (!apiKey) {
    throw new Error(`GMI_API_KEY is missing. Copy .env.example to .env and add your key.\n${describeEnvFile(envPath)}`);
  }
  const baseUrl = ((process.env.GMI_BASE_URL ?? '').trim() || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const modelId = (process.env.GMI_MODEL_ID ?? '').trim() || undefined;
  return { apiKey, baseUrl, modelId };
}

/** Diagnostic for a missing key: variable names and value lengths only, never values. */
function describeEnvFile(envPath: string): string {
  if (!existsSync(envPath)) return '.env: not found';
  const raw = readFileSync(envPath, 'utf8');
  const lines = raw.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#'));
  const shape = lines.map((l) => {
    const eq = l.indexOf('=');
    if (eq < 0) return `  (line without "=", ${l.length} chars)`;
    return `  ${JSON.stringify(l.slice(0, eq))} = <${l.slice(eq + 1).trim().length} chars>`;
  });
  return `.env: ${raw.length} bytes on disk${raw.charCodeAt(0) === 0xfeff ? ' (UTF-8 BOM)' : ''}\n${shape.join('\n')}`;
}

export class GmiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(cfg: GmiConfig, method: 'GET' | 'POST', path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${cfg.baseUrl}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      // Documented optional header for keys that belong to several organisations.
      ...(process.env.GMI_ORG_ID?.trim() ? { 'X-Organization-ID': process.env.GMI_ORG_ID.trim() } : {}),
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) {
    // Never echo request headers; the response body is safe to show.
    throw new GmiError(res.status, `GMI ${method} ${path} -> HTTP ${res.status}: ${text.slice(0, 500)}`);
  }
  return JSON.parse(text) as T;
}

export interface ModelEntry {
  id: string;
  object?: string;
  created?: number;
  owned_by?: string;
  [extra: string]: unknown;
}

/** GET /v1/models: lists models available to this key. Not a billed inference call. */
export async function listModels(cfg: GmiConfig): Promise<ModelEntry[]> {
  const out = await request<{ data?: ModelEntry[] }>(cfg, 'GET', '/models');
  return out.data ?? [];
}

export type ContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | ContentPart[];
}

export interface ChatResult {
  id: string;
  model: string;
  content: string;
  usage: Record<string, unknown>;
  raw: unknown;
}

/**
 * POST /v1/responses (OpenAI Responses protocol, listed on GMI's developers page).
 * Same result shape as chat() so callers can switch routes. BILLED.
 */
export async function respond(
  cfg: GmiConfig,
  messages: ChatMessage[],
  opts: { model?: string; maxTokens?: number; temperature?: number } = {},
): Promise<ChatResult> {
  const model = opts.model ?? cfg.modelId;
  if (!model) throw new Error('No model ID.');
  const system = messages.filter((m) => m.role === 'system').map((m) => (typeof m.content === 'string' ? m.content : '')).join('\n');
  const input = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role,
      content: (typeof m.content === 'string' ? [{ type: 'text' as const, text: m.content }] : m.content).map((p) =>
        p.type === 'text' ? { type: 'input_text', text: p.text } : { type: 'input_image', image_url: p.image_url.url },
      ),
    }));
  const raw = await request<{
    id: string;
    model: string;
    output?: { type: string; content?: { type: string; text?: string }[] }[];
    output_text?: string;
    usage?: Record<string, unknown>;
  }>(cfg, 'POST', '/responses', {
    model,
    instructions: system || undefined,
    input,
    max_output_tokens: opts.maxTokens ?? 4000,
    temperature: opts.temperature ?? 0.4,
  });
  const text =
    raw.output_text ??
    (raw.output ?? []).flatMap((o) => o.content ?? []).filter((c) => c.type === 'output_text').map((c) => c.text ?? '').join('');
  const u = raw.usage ?? {};
  return {
    id: raw.id,
    model: raw.model,
    content: text,
    usage: { ...u, prompt_tokens: u.input_tokens ?? u.prompt_tokens, completion_tokens: u.output_tokens ?? u.completion_tokens },
    raw,
  };
}

/**
 * POST /v1/chat/completions with `stream: true`, concatenating the deltas
 * ourselves (GMI documents usage in the final chunk). Used because the
 * non-streamed body came back with a newline inserted at every chunk boundary.
 */
export async function chatStream(
  cfg: GmiConfig,
  messages: ChatMessage[],
  opts: { model?: string; maxTokens?: number; temperature?: number } = {},
): Promise<ChatResult> {
  const model = opts.model ?? cfg.modelId;
  if (!model) throw new Error('No model ID.');
  const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      'Content-Type': 'application/json',
      ...(process.env.GMI_ORG_ID?.trim() ? { 'X-Organization-ID': process.env.GMI_ORG_ID.trim() } : {}),
    },
    body: JSON.stringify({
      model,
      messages,
      max_tokens: opts.maxTokens ?? 4000,
      temperature: opts.temperature ?? 0.4,
      stream: true,
      stream_options: { include_usage: true },
    }),
  });
  if (!res.ok || !res.body) {
    const text = await res.text();
    throw new GmiError(res.status, `GMI POST /chat/completions (stream) -> HTTP ${res.status}: ${text.slice(0, 500)}`);
  }
  const decoder = new TextDecoder();
  let buf = '';
  let content = '';
  let id = '';
  let gotModel = model;
  let usage: Record<string, unknown> = {};
  let finish: string | undefined;
  const chunks: unknown[] = [];
  for await (const part of res.body as unknown as AsyncIterable<Uint8Array>) {
    buf += decoder.decode(part, { stream: true });
    let nl: number;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (data === '[DONE]') continue;
      const j = JSON.parse(data) as {
        id?: string;
        model?: string;
        choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[];
        usage?: Record<string, unknown> | null;
      };
      chunks.push(j);
      id ||= j.id ?? '';
      gotModel = j.model ?? gotModel;
      const c = j.choices?.[0];
      if (c?.delta?.content) content += c.delta.content;
      if (c?.finish_reason) finish = c.finish_reason;
      if (j.usage) usage = j.usage;
    }
  }
  return { id, model: gotModel, content, usage, raw: { choices: [{ finish_reason: finish }], chunkCount: chunks.length, lastChunk: chunks.at(-1) } };
}

/** POST /v1/chat/completions: a BILLED call. Only invoked by review scripts after approval. */
export async function chat(
  cfg: GmiConfig,
  messages: ChatMessage[],
  opts: { model?: string; maxTokens?: number; temperature?: number } = {},
): Promise<ChatResult> {
  const model = opts.model ?? cfg.modelId;
  if (!model) throw new Error('No model ID: set GMI_MODEL_ID in .env (after verification).');
  const raw = await request<{
    id: string;
    model: string;
    choices: { message: { content: string | null } }[];
    usage?: Record<string, unknown>;
  }>(cfg, 'POST', '/chat/completions', {
    model,
    messages,
    max_tokens: opts.maxTokens ?? 4000,
    temperature: opts.temperature ?? 0.4,
  });
  return {
    id: raw.id,
    model: raw.model,
    content: raw.choices[0]?.message.content ?? '',
    usage: raw.usage ?? {},
    raw,
  };
}
