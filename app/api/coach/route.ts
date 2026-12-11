import { NextResponse } from "next/server";
import { sanitiseAthleteProfile } from "@/lib/profile";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "model"; content: string };
type ProgressLog = { date: string; activity: string; durationMinutes: number; effort: number; notes?: string; discomfort: boolean };

function buildGuidance(question: string, context: string, profile: string, progress: ProgressLog[]) {
  const q = question.toLowerCase();
  const intro = context ? "I’ve taken your assessment into account. " : "";
  const profileLine = profile ? " Your athlete profile is available as self-reported context, but it is not a readiness assessment." : "";
  if (/pain|hurt|injur|dizzy|faint|chest|breathless|concussion|symptom/.test(q)) return "I can’t assess symptoms or determine whether it is safe to continue training. Stop the session if you are experiencing pain, dizziness or unusual symptoms. Chest pain, fainting, severe or unusual breathlessness, or suspected concussion warrants urgent medical care. For a non-urgent injury or persistent discomfort, speak with a qualified healthcare professional before changing your training.";
  if (/ironman|triathlon|marathon|ultra|boxing match|fight|bout|weight cut/.test(q)) return "That goal needs a plan built around your event, current training history and progression, ideally with a qualified coach who can review it in person. Stride’s general guidance is not a substitute for specialist endurance or combat-sport programming. Do not use a generic weekly template for this preparation. Start by confirming your event format, date, current baseline and access to qualified coaching.";
  if (/eat|food|nutrition|protein|meal|hydration|drink/.test(q)) return intro + "A practical starting point is to build regular meals around a carbohydrate source for training energy, a protein source, vegetables or fruit, and fats. Include enough food across the day rather than trying to compensate for training by restricting intake. Hydrate regularly and adjust for heat, session duration and sweat loss. Specific needs depend on your sport, health, dietary pattern and food access; a sports dietitian can help with individual targets." + profileLine;
  if (/busy|schedule|time|week|balance|availability/.test(q)) return intro + "Make consistency fit your actual week. Choose a small number of realistic training windows, decide in advance which session matters most, and keep a shorter fallback option for disrupted days. Avoid trying to cram missed sessions together. Recovery and rest days are part of the structure, not unused space." + profileLine;
  if (/month|start|beginner|first|structure|plan/.test(q)) return intro + "For a first training block, begin with a repeatable routine rather than a demanding target. Establish your available days, keep most early sessions comfortable, learn the movement or sport-specific basics, and record how each session felt. Increase only one training variable at a time and leave room for recovery. The right progression depends on your goal and current baseline; this general guidance is not an individual training prescription." + profileLine;
  if (/progress|track|measure|improve|result/.test(q)) {
    const total = progress.reduce((sum, item) => sum + item.durationMinutes, 0);
    const logSummary = progress.length ? " Your log currently contains " + progress.length + " self-reported session(s), including " + total + " recorded minutes." : " You have not logged any sessions yet, so there is no training history to review.";
    const caution = progress.some((entry) => entry.discomfort) ? " Your log also contains a discomfort flag; do not use progress metrics to justify training through symptoms. Seek appropriate professional review." : progress.filter((entry) => entry.effort >= 8).length >= 2 ? " Several logged sessions have a high perceived-effort rating. Review whether your schedule leaves enough recovery; these entries alone cannot establish readiness." : "";
    return "Track a few consistent measures: sessions completed, duration, perceived effort, how well the session matched its purpose, and any discomfort. Compare similar weeks rather than treating one result as proof of fitness change." + logSummary + caution;
  }
  return intro + "A useful way to work through this is to clarify the outcome, your current baseline, the time you can realistically commit and any constraints that affect training. Then choose the simplest repeatable next step and review how it goes. Tell me which part you want to work through first: training structure, recovery, nutrition or progress." + profileLine;
}

export async function POST(request: Request) {
  let body: { messages?: ChatMessage[]; assessment?: Record<string, unknown>; progress?: ProgressLog[]; profile?: Record<string, unknown> };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }
  const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  if (!messages.length || messages.some((item) => !item || !["user", "model"].includes(item.role) || typeof item.content !== "string" || item.content.length > 4000)) return NextResponse.json({ error: "Provide up to 12 valid chat messages, each no longer than 4,000 characters." }, { status: 400 });
  const assessment = body.assessment && typeof body.assessment === "object" ? body.assessment : {};
  const allowedKeys = ["goal", "experience", "availability", "targetDate", "focus", "eventFormat", "currentBaseline", "coachAccess", "sessionLength", "equipment", "readiness", "foodRegion", "dietaryPattern", "foodAvoidances"];
  const context = Object.entries(assessment).filter(([key, value]) => allowedKeys.includes(key) && typeof value === "string").map(([key, value]) => key + ": " + String(value).slice(0, 120)).join("\n");
  const athleteProfile = body.profile && typeof body.profile === "object" ? sanitiseAthleteProfile(body.profile) : null;
  const profileContext = athleteProfile ? Object.entries(athleteProfile).filter(([, value]) => value).map(([key, value]) => key + ": " + value).join("\n") : "";
  const progress = Array.isArray(body.progress) ? body.progress.slice(0, 14) : [];
  const safeProgress = progress.filter((entry) => entry && typeof entry.date === "string" && typeof entry.activity === "string" && Number.isFinite(entry.durationMinutes) && Number.isFinite(entry.effort) && typeof entry.discomfort === "boolean").map((entry) => ({ date: entry.date.slice(0, 10), activity: entry.activity.slice(0, 80), durationMinutes: Math.max(0, Math.min(600, entry.durationMinutes)), effort: Math.max(1, Math.min(10, entry.effort)), notes: typeof entry.notes === "string" ? entry.notes.slice(0, 160) : "", discomfort: entry.discomfort }));
  const latestQuestion = [...messages].reverse().find((message) => message.role === "user")?.content || "";
  const answer = buildGuidance(latestQuestion, context, profileContext, safeProgress);
  return NextResponse.json({ answer, mode: "guided", source: "Stride built-in guidance" });
}