import { NextResponse } from "next/server";
import { sanitiseAthleteProfile } from "@/lib/profile";
import { askBedrock } from "@/lib/coach/bedrock";
import { rulesGuidance } from "@/lib/coach/rules";
import { screenMessage } from "@/lib/coach/safety";
import type { ChatMessage, CoachContext, ProgressLog } from "@/lib/coach/types";
import { getAiStatus } from "@/lib/ai-status";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BODY_BYTES = 60_000;
const ALLOWED_ASSESSMENT_KEYS = [
  "goal", "experience", "availability", "targetDate", "focus", "eventFormat",
  "currentBaseline", "coachAccess", "sessionLength", "equipment", "readiness",
  "foodRegion", "dietaryPattern", "foodAvoidances",
];

type CoachRequest = {
  messages?: ChatMessage[];
  assessment?: Record<string, unknown>;
  progress?: ProgressLog[];
  profile?: Record<string, unknown>;
};

function json(data: Record<string, unknown>, status = 200, headers?: HeadersInit) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

async function readJson(request: Request): Promise<
  | { ok: true; value: unknown }
  | { ok: false; status: 400 | 413; message: string }
> {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return { ok: false, status: 413, message: "Request is too large." };
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return { ok: false, status: 400, message: "Send the request as JSON." };
  }

  if (!request.body) {
    return { ok: false, status: 400, message: "Request body must be valid JSON." };
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let raw = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, status: 413, message: "Request is too large." };
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false, status: 400, message: "Request body must be valid JSON." };
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "coach"), 20, 10 * 60 * 1000);
  if (!limit.ok) {
    return json(
      { error: "Too many requests. Try again in a few minutes." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const parsed = await readJson(request);
  if (!parsed.ok) return json({ error: parsed.message }, parsed.status);
  if (!isRecord(parsed.value)) return json({ error: "Request body must be a JSON object." }, 400);

  const body = parsed.value as CoachRequest;
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (
    messages.length < 1 ||
    messages.length > 12 ||
    messages.some(
      (item) =>
        !item ||
        !["user", "model"].includes(item.role) ||
        typeof item.content !== "string" ||
        item.content.trim().length === 0 ||
        item.content.length > 4000,
    ) ||
    !messages.some((item) => item.role === "user")
  ) {
    return json(
      { error: "Provide 1–12 chat messages, including a user message. Each message must contain 1–4,000 characters." },
      400,
    );
  }

  const assessment = isRecord(body.assessment) ? body.assessment : {};
  const assessmentText = Object.entries(assessment)
    .filter(([key, value]) => ALLOWED_ASSESSMENT_KEYS.includes(key) && typeof value === "string")
    .map(([key, value]) => key + ": " + String(value).slice(0, 120))
    .join("\n");

  const athleteProfile = isRecord(body.profile) ? sanitiseAthleteProfile(body.profile) : null;
  const profileText = athleteProfile
    ? Object.entries(athleteProfile).filter(([, value]) => value).map(([key, value]) => key + ": " + value).join("\n")
    : "";

  const progress = (Array.isArray(body.progress) ? body.progress.slice(0, 14) : [])
    .filter(
      (entry) =>
        entry &&
        typeof entry.date === "string" &&
        typeof entry.activity === "string" &&
        Number.isFinite(entry.durationMinutes) &&
        Number.isFinite(entry.effort) &&
        typeof entry.discomfort === "boolean",
    )
    .map((entry) => ({
      date: entry.date.slice(0, 10),
      activity: entry.activity.slice(0, 80),
      durationMinutes: Math.max(0, Math.min(600, entry.durationMinutes)),
      effort: Math.max(1, Math.min(10, entry.effort)),
      notes: typeof entry.notes === "string" ? entry.notes.slice(0, 160) : "",
      discomfort: entry.discomfort,
    }));

  const ctx: CoachContext = { assessment: assessmentText, profile: profileText, progress };
  const latestQuestion = [...messages].reverse().find((message) => message.role === "user")?.content || "";

  // Safety checks return fixed guidance before any model request is made.
  const flagged = screenMessage(latestQuestion);
  if (flagged) return json({ answer: flagged.reply, mode: "safety", source: "Stride safety check" });

  if (getAiStatus().modelEnabled) {
    try {
      const answer = await askBedrock(messages, ctx, latestQuestion);
      return json({ answer, mode: "model", source: "Stride Coach" });
    } catch (error) {
      console.error("coach model call failed, using rules fallback:", error instanceof Error ? error.name : "unknown");
    }
  }

  return json({ answer: rulesGuidance(latestQuestion, ctx), mode: "guided", source: "Stride Coach" });
}
