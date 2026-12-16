"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { Photo } from "@/components/photo";
import type { MediaKey } from "@/lib/media";

const steps: { title: string; detail: string; href: string; link: string; photo: MediaKey }[] = [
  { title: "Answer the assessment", detail: "Your goal, your experience, the days you can protect and a readiness check. Event details, food context and a current baseline are optional.", href: "/app", link: "Start the assessment", photo: "stretch" },
  { title: "Get a weekly structure", detail: "Sessions sized to your available days and session length, with training, skill and recovery days set out. It stays a starting point you can adjust.", href: "/app/plan", link: "See the plan view", photo: "trackRunner" },
  { title: "Read your sport guide", detail: "What your discipline demands, the baseline worth knowing first, how preparation is staged and where qualified oversight is needed.", href: "/app/sport-guide", link: "Open the sport guide", photo: "laneNumbers" },
  { title: "Log sessions, review the week", detail: "Record duration, effort and any discomfort. The weekly review shows minutes, average effort and how the load changed from last week.", href: "/app/progress", link: "Open the training log", photo: "liftWoman" },
];

export function Steps() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="border-t border-line">
      {steps.map((step, index) => {
        const isOpen = open === index;
        const id = `step-${index}`;
        return (
          <li key={step.title} className="motion-card border-b border-line">
            <h3>
              <button type="button" onClick={() => setOpen(isOpen ? -1 : index)} aria-expanded={isOpen} aria-controls={id} className="flex min-h-[72px] w-full items-center gap-5 py-4 text-left">
                <span className="tabular w-7 text-sm text-faint">{String(index + 1).padStart(2, "0")}</span>
                <span className="heading flex-1 text-[22px] sm:text-[26px]">{step.title}</span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-150 ${isOpen ? "bg-ink text-white" : "bg-sunken"}`}>{isOpen ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}</span>
              </button>
            </h3>
            <div id={id} hidden={!isOpen} className="pb-6 pl-12">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-md">
                  <p className="text-[15px] leading-7 text-muted">{step.detail}</p>
                  <Link href={step.href} className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ink px-4 text-sm font-medium transition-colors duration-150 hover:bg-ink hover:text-white">{step.link} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                </div>
                <Photo name={step.photo} decorative sizes="200px" className="hidden h-28 w-44 shrink-0 rounded-card sm:block" />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
