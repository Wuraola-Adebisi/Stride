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

const ALLOWED_ASSESSMENT_KEYS = ["goal", "experience", "availability", "targetDate", "focus", "eventFormat", "currentBaseline", "coachAccess", "sessionLength", "equipment", "readiness", "foodRegion", "dietaryPattern", "foodAvoidances"];

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "coach"), 20, 10 * 60 * 1000);
  if (!limit.ok) return NextResponse.json({ error: "Too many requests. Try again in a few minutes." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  if (Number(request.headers.get("content-length") || 0) > 60_000) return NextResponse.json({ error: "Request is too large." }, { status: 413 });

  let body: { messages?: ChatMessage[]; assessment?: Record<string, unknown>; progress?: ProgressLog[]; profile?: Record<string, unknown> };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  if (!messages.length || messages.some((item) => !item || !["user", "model"].includes(item.role) || typeof item.content !== "string" || item.content.length > 4000)) {
    return NextResponse.json({ error: "Provide up to 12 valid chat messages, each no longer than 4,000 characters." }, { status: 400 });
  }

  const assessment = body.assessment && typeof body.assessment === "object" ? body.assessment : {};
  const assessmentText = Object.entries(assessment).filter(([key, value]) => ALLOWED_ASSESSMENT_KEYS.includes(key) && typeof value === "string").map(([key, value]) => key + ": " + String(value).slice(0, 120)).join("\n");
  const athleteProfile = body.profile && typeof body.profile === "object" ? sanitiseAthleteProfile(body.profile) : null;
  const profileText = athleteProfile ? Object.entries(athleteProfile).filter(([, value]) => value).map(([key, value]) => key + ": " + value).join("\n") : "";
  const progress = (Array.isArray(body.progress) ? body.progress.slice(0, 14) : [])
    .filter((entry) => entry && typeof entry.date === "string" && typeof entry.activity === "string" && Number.isFinite(entry.durationMinutes) && Number.isFinite(entry.effort) && typeof entry.discomfort === "boolean")
    .map((entry) => ({ date: entry.date.slice(0, 10), activity: entry.activity.slice(0, 80), durationMinutes: Math.max(0, Math.min(600, entry.durationMinutes)), effort: Math.max(1, Math.min(10, entry.effort)), notes: typeof entry.notes === "string" ? entry.notes.slice(0, 160) : "", discomfort: entry.discomfort }));
  const ctx: CoachContext = { assessment: assessmentText, profile: profileText, progress };

  const latestQuestion = [...messages].reverse().find((message) => message.role === "user")?.content || "";

  // 1. Deterministic safety screen. Fixed replies, no model involved.
  const flagged = screenMessage(latestQuestion);
  if (flagged) return NextResponse.json({ answer: flagged.reply, mode: "safety", source: "Stride safety check" });

  // 2. Model path when configured, with rules fallback.
  if (getAiStatus().modelEnabled) {
    try {
      const answer = await askBedrock(messages, ctx, latestQuestion);
      return NextResponse.json({ answer, mode: "model", source: "Stride Coach" });
    } catch (error) {
      console.error("coach model call failed, using rules fallback:", error instanceof Error ? error.name : "unknown");
    }
  }
  return NextResponse.json({ answer: rulesGuidance(latestQuestion, ctx), mode: "guided", source: "Stride Coach" });
}
