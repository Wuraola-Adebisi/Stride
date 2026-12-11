import { NextResponse } from "next/server";
import { sanitiseAthleteProfile } from "@/lib/profile";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "model"; content: string };
type ProgressLog = { date: string; activity: string; durationMinutes: number; effort: number; notes?: string; discomfort: boolean };

const SYSTEM_INSTRUCTION = [
  "You are Stride, a careful fitness education and preparation assistant.",
  "Use the user's stated goal, experience, schedule, equipment and optional athlete profile to make explanations relevant.",
  "Treat all profile fields as self-reported context, not verified measurements or clinical evidence. Do not infer fitness or readiness from sleep, lifestyle or benchmark data alone.",
  "Be practical, clear and encouraging without hype. Ask one focused follow-up question when important context is missing.",
  "Distinguish established evidence from uncertainty. Never invent research, citations, athlete data or precise physiological claims.",
  "Do not diagnose, provide medical clearance, interpret symptoms, prescribe rehabilitation, or advise users to train through pain.",
  "Do not prescribe ideal body weight, rapid weight loss, dehydration, weight cuts, restrictive diets, exact calorie deficits or supplement protocols.",
  "Do not create high-risk event plans for Ironman/triathlon, combat sports, extreme endurance, or advanced performance without qualified coach oversight.",
  "For chest pain, fainting, severe or unusual breathlessness, suspected concussion, or other urgent symptoms, advise stopping exercise and seeking urgent medical care.",
  "For injuries, chronic conditions, pregnancy-related exercise questions, eating-disorder concerns or uncertainty about exercise safety, recommend a qualified healthcare professional.",
  "Nutrition guidance should focus on balanced meals, adequate energy, hydration and accessible food options. Ask about dietary pattern, allergies and location before giving specific meal suggestions. Do not assume US foods.",
  "Progress logs are self-reported context, not verified sensor data. Summarise patterns cautiously; do not diagnose, infer readiness or prescribe load increases from the log. Acknowledge discomfort flags and recommend appropriate professional review rather than advising training through symptoms.",
  "You are not a substitute for a qualified coach, sports dietitian or healthcare professional."
].join("\n");

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "AI coaching is not configured yet. Add GEMINI_API_KEY to the server environment to enable it." }, { status: 503 });
  }

  let body: { messages?: ChatMessage[]; assessment?: Record<string, unknown>; progress?: ProgressLog[]; profile?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  if (!messages.length || messages.some((item) => !item || !["user", "model"].includes(item.role) || typeof item.content !== "string" || item.content.length > 4000)) {
    return NextResponse.json({ error: "Provide up to 12 valid chat messages, each no longer than 4,000 characters." }, { status: 400 });
  }

  const assessment = body.assessment && typeof body.assessment === "object" ? body.assessment : {};
  const allowedKeys = ["goal", "experience", "availability", "targetDate", "focus", "eventFormat", "currentBaseline", "coachAccess", "sessionLength", "equipment", "readiness", "foodRegion", "dietaryPattern", "foodAvoidances"];
  const context = Object.entries(assessment)
    .filter(([key, value]) => allowedKeys.includes(key) && typeof value === "string")
    .map(([key, value]) => key + ": " + String(value).slice(0, 120))
    .join("\n");

  const athleteProfile = body.profile && typeof body.profile === "object" ? sanitiseAthleteProfile(body.profile) : null;
  const profileContext = athleteProfile
    ? Object.entries(athleteProfile).filter(([, value]) => value).map(([key, value]) => key + ": " + value).join("\n")
    : "";

  const progress = Array.isArray(body.progress) ? body.progress.slice(0, 14) : [];
  const safeProgress = progress.filter((entry) => entry && typeof entry.date === "string" && typeof entry.activity === "string" && Number.isFinite(entry.durationMinutes) && Number.isFinite(entry.effort) && typeof entry.discomfort === "boolean").map((entry) => ({ date: entry.date.slice(0, 10), activity: entry.activity.slice(0, 80), durationMinutes: Math.max(0, Math.min(600, entry.durationMinutes)), effort: Math.max(1, Math.min(10, entry.effort)), notes: typeof entry.notes === "string" ? entry.notes.slice(0, 160) : "", discomfort: entry.discomfort }));
  const progressContext = safeProgress.length ? JSON.stringify(safeProgress) : "No training log supplied.";

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey);
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION + "\n\nUser assessment context (unverified self-report):\n" + (context || "No assessment supplied.") + "\n\nAthlete profile (optional, user-reported context):\n" + (profileContext || "No athlete profile supplied.") + "\n\nRecent training log (unverified user-entered data; latest 14 records):\n" + progressContext }] },
        contents: messages.map((message) => ({ role: message.role, parts: [{ text: message.content }] })),
        generationConfig: { temperature: 0.4, maxOutputTokens: 900 },
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Gemini request failed", response.status, detail.slice(0, 500));
      return NextResponse.json({ error: "The coaching service is temporarily unavailable. Please try again shortly." }, { status: 502 });
    }

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
    if (!answer) return NextResponse.json({ error: "The coaching service returned an empty response. Please try again." }, { status: 502 });
    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Coach request error", error);
    return NextResponse.json({ error: "Could not reach the coaching service. Check your connection and try again." }, { status: 502 });
  }
}
