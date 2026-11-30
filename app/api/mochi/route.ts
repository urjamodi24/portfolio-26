import Anthropic from "@anthropic-ai/sdk";
import { MOCHI_PERSONA, buildKnowledge, type Visitor } from "@/lib/mochi/knowledge";
import { offlineAnswer } from "@/lib/mochi/offline";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_MESSAGES = 12;
const MAX_CHARS = 1500;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;

// Best-effort, per-instance rate limit. Swap for Upstash/Redis in production at scale.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const SYSTEM = `${MOCHI_PERSONA}\n\n--- CONTEXT ABOUT URJA ---\n${buildKnowledge()}`;

function sanitize(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  const msgs = raw
    .filter((m): m is ChatMessage => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_MESSAGES);
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  return msgs;
}

function textStream(text: string) {
  const encoder = new TextEncoder();
  const words = text.split(/(\s+)/);
  return new ReadableStream({
    async start(controller) {
      for (const w of words) {
        controller.enqueue(encoder.encode(w));
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.close();
    },
  });
}

const headers = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" };

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return new Response("I need a tiny nap — too many questions at once. Try again in a minute!", { status: 429, headers });
  }

  let body: { messages?: unknown; visitor?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request", { status: 400, headers });
  }
  const messages = sanitize(body.messages);
  if (!messages.length) return new Response("Bad request", { status: 400, headers });
  const visitor = (["recruiter", "developer", "designer"] as const).find((v) => v === body.visitor) as Visitor | undefined;
  const lastQuestion = messages[messages.length - 1].content;

  // No credentials configured → answer from local content, same streaming shape.
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    return new Response(textStream(offlineAnswer(lastQuestion, visitor)), { headers: { ...headers, "X-Mochi-Mode": "offline" } });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();
  const visitorNote = visitor ? `\n\nThe visitor said they are a ${visitor}.` : "";

  const stream = new ReadableStream({
    async start(controller) {
      let emitted = false;
      try {
        const response = client.beta.messages.stream({
          model: "claude-opus-5-5",
          max_tokens: 4096,
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: "low" },
          system: [{ type: "text", text: SYSTEM + visitorNote, cache_control: { type: "ephemeral" } }],
          messages,
        });
        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            emitted = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await response.finalMessage();
        if (final.stop_reason === "refusal" && !emitted) {
          controller.enqueue(encoder.encode(`I can only help with questions about Urja and her work. Try asking about her projects!`));
        }
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) {
          controller.enqueue(encoder.encode("I'm a bit busy right now — try again in a moment!"));
        } else if (!emitted) {
          // Any other failure (auth, network, 5xx): fall back to local answers so the chat never dead-ends.
          controller.enqueue(encoder.encode(offlineAnswer(lastQuestion, visitor)));
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { ...headers, "X-Mochi-Mode": "claude" } });
}
