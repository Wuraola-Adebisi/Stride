"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  { q: "Is Stride a coach?", a: "Stride helps you build a starting structure, understand what your goal demands and review your training. For a first bout or a triathlon, prepare with a qualified coach who can guide you in person." },
  { q: "What if I have an injury or a health concern?", a: "Tell us in the readiness step. If you report a concern or are unsure whether exercise is suitable, Stride will pause the training schedule and recommend a conversation with a qualified healthcare professional. Stride does not diagnose or provide medical clearance." },
  { q: "Where does my information go?", a: "Your assessment, profile and training log are saved in your browser. When you use Stride Coach or search the food library, the information needed to respond is processed on Stride's server. Read the Privacy Notice for details." },
  { q: "Will it give me a meal plan?", a: "The food library provides estimated nutrition information for individual foods; it does not create meal plans. For personalised fuelling or weight-class nutrition, work with a qualified sports dietitian." },
  { q: "How long is the assessment?", a: "Four short steps: your goal, your starting point, your week and a readiness check. The extra details are optional, and you can update your answers later." },
];

export function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="eyebrow">Good to know</p>
        <h2 className="display mt-4 text-[44px] sm:text-[64px]">Questions, answered</h2>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {questions.map((item, index) => (
          <div key={item.q}>
            <button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} className="flex min-h-[76px] w-full items-center justify-between gap-5 py-5 text-left">
              <span className="text-base font-medium">{item.q}</span>
              <ChevronDown size={18} className={`shrink-0 transition-transform ${open === index ? "rotate-180" : ""}`} />
            </button>
            {open === index && <p className="max-w-2xl pb-6 text-sm leading-7 text-muted">{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
