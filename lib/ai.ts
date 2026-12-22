import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { aiProvider, anthropicModel, openRouterModels } from "./env";

export type ImageInput = { mediaType: "image/jpeg" | "image/png" | "image/webp"; data: string };
export type ChatMessage = { role: "user" | "assistant"; content: string };

/** An error whose message is safe and useful to show a student. */
export class AiError extends Error {}

const TIMEOUT = 55_000;
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const claude = () => new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY!.trim(), timeout: TIMEOUT, maxRetries: 1 });

function explain(status: number | undefined): AiError {
  if (status === 401 || status === 403) return new AiError("The AI key isn't working. If you run this site, check the key in .env.");
  if (status === 402) return new AiError("The AI account has run out of credit. If you run this site, top it up.");
  if (status === 404) return new AiError("The AI model wasn't found. If you run this site, check the model name in .env.");
  if (status === 429 || status === 529) return new AiError("The AI is busy right now. Try again in a minute.");
  return new AiError("The AI couldn't be reached. Try again in a moment.");
}

function toAiError(err: unknown): AiError {
  if (err instanceof AiError) return err;
  console.error("AI request failed:", err instanceof Error ? err.message : err);
  return explain(err instanceof Anthropic.APIError ? (err.status as number | undefined) : undefined);
}

async function openRouter(body: Record<string, unknown>, signal: AbortSignal) {
  const models = openRouterModels();
  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.OPENROUTER_API_KEY!.trim()}`, "content-type": "application/json", "x-title": "PaperTrail" },
    // data_collection "deny": never send students' work to a host that trains on it.
    body: JSON.stringify({ model: models[0], models, provider: { data_collection: "deny" }, ...body }),
    signal,
  });
  if (!res.ok) {
    console.error("OpenRouter error", res.status, (await res.text()).slice(0, 300));
    throw explain(res.status);
  }
  return res;
}

/** One request that must come back as JSON matching `schema`. */
export async function askJson(opts: { system: string; before: string; images?: ImageInput[]; after?: string; schema: Record<string, unknown>; name: string }): Promise<string> {
  const images = opts.images ?? [];
  try {
    if (aiProvider() === "anthropic") {
      const content: Anthropic.ContentBlockParam[] = [
        { type: "text", text: opts.before },
        ...images.map((i): Anthropic.ContentBlockParam => ({ type: "image", source: { type: "base64", media_type: i.mediaType, data: i.data } })),
      ];
      if (opts.after) content.push({ type: "text", text: opts.after });
      const res = await claude().messages.create({
        model: anthropicModel(),
        max_tokens: 6000,
        system: opts.system,
        messages: [{ role: "user", content }],
        output_config: { format: { type: "json_schema", schema: opts.schema } },
      });
      if (res.stop_reason === "max_tokens") throw new AiError("The AI's reply was cut short. Try again.");
      const text = res.content.find((b) => b.type === "text");
      if (!text || text.type !== "text") throw new AiError("The AI sent back an empty reply. Try again.");
      return text.text;
    }
    const content = [
      { type: "text", text: opts.before },
      ...images.map((i) => ({ type: "image_url", image_url: { url: `data:${i.mediaType};base64,${i.data}` } })),
      ...(opts.after ? [{ type: "text", text: opts.after }] : []),
    ];
    const res = await openRouter(
      {
        max_tokens: 6000,
        temperature: 0.2,
        messages: [
          { role: "system", content: `${opts.system}\n\nReply with ONLY a JSON object matching the schema. No other text.` },
          { role: "user", content },
        ],
        response_format: { type: "json_schema", json_schema: { name: opts.name, strict: true, schema: opts.schema } },
      },
      AbortSignal.timeout(TIMEOUT),
    );
    const text = (await res.json())?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) throw new AiError("The AI sent back an empty reply. Try again.");
    return text;
  } catch (err) {
    throw toAiError(err);
  }
}

/** Streams a plain-text chat reply. Waits for the first words so early errors get a proper status. */
export async function streamChat(system: string, messages: ChatMessage[], signal: AbortSignal): Promise<ReadableStream<Uint8Array>> {
  const chunks = aiProvider() === "anthropic" ? claudeChunks(system, messages, signal) : openRouterChunks(system, messages, signal);
  let first: IteratorResult<string>;
  try {
    first = await chunks.next();
  } catch (err) {
    throw toAiError(err);
  }
  if (first.done) throw new AiError("The tutor sent back an empty reply. Try again.");
  const encoder = new TextEncoder();
  let pending: string | null = first.value;
  return new ReadableStream({
    async pull(controller) {
      try {
        if (pending !== null) {
          controller.enqueue(encoder.encode(pending));
          pending = null;
          return;
        }
        const next = await chunks.next();
        if (next.done) controller.close();
        else controller.enqueue(encoder.encode(next.value));
      } catch (err) {
        controller.error(toAiError(err));
      }
    },
    async cancel() {
      await chunks.return?.(undefined);
    },
  });
}

async function* claudeChunks(system: string, messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string, void> {
  const stream = claude().messages.stream({ model: anthropicModel(), max_tokens: 1500, system, messages }, { signal });
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") yield event.delta.text;
  }
}

async function* openRouterChunks(system: string, messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string, void> {
  const res = await openRouter(
    { max_tokens: 1500, temperature: 0.4, stream: true, messages: [{ role: "system", content: system }, ...messages] },
    AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT)]),
  );
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      buffer += value;
      const lines = buffer.split("\n");
      buffer = lines.pop()!;
      for (const line of lines) {
        const data = line.startsWith("data:") ? line.slice(5).trim() : "";
        if (!data) continue;
        if (data === "[DONE]") return;
        const event = JSON.parse(data);
        if (event.error) throw explain(Number(event.error.code) || undefined);
        const text = event.choices?.[0]?.delta?.content;
        if (text) yield text;
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}
