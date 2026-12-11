"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Photo } from "@/components/photo";

const questions = [
  { q: "Is Stride a coach?", a: "It gives you a starting structure and the reasoning behind it. The guided coach answers from built-in guidance, not a live AI model, and it can't watch you move. For a first bout or a triathlon it tells you to work with a qualified coach." },
  { q: "What if I have an injury or a health concern?", a: "Say so in the readiness step. Stride won't put a schedule in front of you until you've spoken to a qualified healthcare professional, and it never diagnoses or clears anyone to train." },
  { q: "Where does my information go?", a: "It stays in this browser, on this device. There's no account yet, so nothing syncs. Delete training records from the log, or clear everything through your browser's site settings." },
  { q: "Will it give me a meal plan?", a: "No. Food search shows approximate nutrients from a small built-in reference, and you can note where you eat and what you avoid. Calorie targets and weight-class decisions belong with a sports dietitian." },
  { q: "How long is the assessment?", a: "Four short steps: your goal, your starting point, your week and a readiness check. Everything beyond the basics is optional, and you can edit your answers later." },
];

export function Questions() {
  const [index, setIndex] = useState(0);
  const go = (step: number) => setIndex((current) => (current + step + questions.length) % questions.length);
  const item = questions[index];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-xl text-[44px] sm:text-[56px]">Questions before you start</h2>
        <div className="flex items-center gap-3">
          <p className="tabular text-[15px] text-faint" aria-hidden="true">{index + 1} / {questions.length}</p>
          <button type="button" onClick={() => go(-1)} aria-label="Previous question" className="grid h-12 w-12 place-items-center rounded-full border border-field bg-surface transition-colors duration-150 hover:bg-sunken"><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next question" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition-colors duration-150 hover:bg-brand"><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-[minmax(0,320px)_1fr] lg:grid-cols-[360px_1fr_200px] lg:items-end">
        <Photo name="stretch" sizes="(min-width: 768px) 360px, 100vw" className="hidden h-[380px] w-full rounded-panel md:block" />
        <div aria-live="polite" className="rounded-panel bg-surface p-7 shadow-panel sm:p-10 lg:bg-transparent lg:p-0 lg:shadow-none">
          <p className="text-sm text-faint lg:hidden">Question {index + 1} of {questions.length}</p>
          <h3 className="heading mt-2 text-[30px] sm:text-[40px] lg:mt-0">{item.q}</h3>
          <p className="mt-5 max-w-xl text-[17px] leading-8 text-muted">{item.a}</p>
        </div>
        <Photo name="football" decorative sizes="200px" className="hidden h-[200px] w-full rounded-card lg:block" />
      </div>
      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Jump to a question">
        {questions.map((entry, i) => (
          <li key={entry.q}>
            <button type="button" onClick={() => setIndex(i)} aria-pressed={i === index} className={`min-h-11 rounded-full border px-4 text-sm transition-colors duration-150 ${i === index ? "border-ink bg-ink text-white" : "border-field bg-surface text-muted hover:text-ink"}`}>{entry.q}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
