import { EVENT_RISK } from "./safety";
import type { CoachContext } from "./types";

/** Rules-based guidance. Used when no model is configured or a model call fails. */
export function rulesGuidance(question: string, ctx: CoachContext) {
  const q = question.toLowerCase();
  const intro = ctx.assessment ? "I can see your assessment. " : "";
  const profileLine = ctx.profile ? " I can also see your athlete profile." : "";
  if (EVENT_RISK.test(q)) return "A first marathon, ultra, triathlon or combat-sport bout needs preparation built around the event and your training history. Work with a qualified endurance or combat-sport coach to plan the progression, technical demands and recovery. Start by confirming your event format, date, current baseline and access to coaching.";
  if (/eat|food|nutrition|protein|meal|hydration|drink/.test(q)) return intro + "A practical starting point is to build regular meals around a carbohydrate source for training energy, a protein source, vegetables or fruit, and fats. Include enough food across the day rather than trying to compensate for training by restricting intake. Hydrate regularly and adjust for heat, session duration and sweat loss. Specific needs depend on your sport, health, dietary pattern and food access; a sports dietitian can help with individual targets." + profileLine;
  if (/busy|schedule|time|week|balance|availability/.test(q)) return intro + "Make consistency fit your actual week. Choose a small number of realistic training windows, decide in advance which session matters most, and keep a shorter fallback option for disrupted days. Avoid trying to cram missed sessions together. Recovery and rest days are part of the structure, not unused space." + profileLine;
  if (/month|start|beginner|first|structure|plan/.test(q)) return intro + "For a first training block, begin with a repeatable routine rather than a demanding target. Establish your available days, keep most early sessions comfortable, learn the movement or sport-specific basics, and record how each session felt. Increase only one training variable at a time and leave room for recovery. Choose progression around your goal and current baseline, and ask a qualified coach to review it when you need a more specific plan." + profileLine;
  if (/progress|track|measure|improve|result/.test(q)) {
    const total = ctx.progress.reduce((sum, item) => sum + item.durationMinutes, 0);
    const logSummary = ctx.progress.length ? " Your log currently contains " + ctx.progress.length + " self-reported session(s), including " + total + " recorded minutes." : " You have not logged any sessions yet, so there is no training history to review.";
    const caution = ctx.progress.some((entry) => entry.discomfort) ? " Your log also contains a discomfort flag; do not use progress metrics to justify training through symptoms. Seek appropriate professional review." : ctx.progress.filter((entry) => entry.effort >= 8).length >= 2 ? " Several logged sessions have a high perceived-effort rating. Review whether your schedule leaves enough recovery; use these effort ratings alongside how you felt and how well you recovered." : "";
    return "Track a few consistent measures: sessions completed, duration, perceived effort, how well the session matched its purpose, and any discomfort. Compare similar weeks rather than treating one result as proof of fitness change." + logSummary + caution;
  }
  return intro + "A useful way to work through this is to clarify the outcome, your current baseline, the time you can realistically commit and any constraints that affect training. Then choose the simplest repeatable next step and review how it goes. Tell me which part you want to work through first: training structure, recovery, nutrition or progress." + profileLine;
}
