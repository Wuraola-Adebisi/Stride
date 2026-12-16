"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/photo";
import { homeGoals } from "@/lib/goals";

export function GoalShowcase() {
  const [active, setActive] = useState(0);
  const count = homeGoals.length;
  const order = [0, 1, 2].map((offset) => homeGoals[(active + offset) % count]);
  const [feature, ...rest] = order;
  const go = (step: number) => setActive((current) => (current + step + count) % count);

  return (
    <>
      {/* Desktop: one featured goal, the next two beside it, arrows to move through */}
      <div className="mt-12 hidden gap-4 lg:grid lg:grid-cols-[1.25fr_1fr]">
        <Link href={`/app?goal=${feature.id}`} className="motion-card group relative block h-[440px] overflow-hidden rounded-panel" aria-live="polite">
          <Photo name={feature.photo} sizes="(min-width: 1024px) 680px, 100vw" className="absolute inset-0 h-full w-full transition-transform duration-500 ease-standard group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
          <ul className="absolute left-5 top-5 flex flex-wrap gap-2">
            {feature.tags.map((tag) => <li key={tag} className="rounded-full border border-white/70 bg-night/20 px-3 py-1 text-sm text-white backdrop-blur-sm">{tag}</li>)}
          </ul>
          <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6">
            <div>
              <h3 className="display text-[56px] text-white">{feature.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-6 text-white/85">{feature.detail}</p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-surface text-ink transition-transform duration-200 group-hover:-translate-y-0.5"><ArrowUpRight size={22} aria-hidden="true" /></span>
          </div>
        </Link>
        <div className="flex flex-col">
          <div className="grid flex-1 grid-cols-2 gap-4">
            {rest.map((goal) => (
              <button key={goal.id} type="button" onClick={() => setActive(homeGoals.indexOf(goal))} className="motion-card group relative overflow-hidden rounded-panel text-left" aria-label={`Show ${goal.title}`}>
                <Photo name={goal.photo} sizes="300px" className="absolute inset-0 h-full w-full transition-transform duration-500 ease-standard group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/75 to-transparent" />
                <span className="heading absolute inset-x-5 bottom-5 text-2xl text-white">{goal.title}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-end justify-between gap-6">
            <p className="max-w-xs text-[15px] leading-6 text-muted">Pick the closest match. You can name the exact race, sport or outcome in the assessment.</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous goal" className="grid h-12 w-12 place-items-center rounded-full border border-field bg-surface transition-colors duration-150 hover:bg-sunken"><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next goal" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition-colors duration-150 hover:bg-brand"><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile and tablet: swipeable rail of every goal */}
      <ul className="rail -mx-4 mt-10 flex gap-3 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:hidden">
        {homeGoals.map((goal) => (
          <li key={goal.id} className="motion-card w-[82%] shrink-0 sm:w-[46%]">
            <Link href={`/app?goal=${goal.id}`} className="relative block h-[420px] overflow-hidden rounded-panel">
              <Photo name={goal.photo} sizes="(min-width: 640px) 46vw, 82vw" className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <h3 className="heading text-[30px] text-white">{goal.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-white/85">{goal.detail}</p>
              </div>
              <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-surface text-ink"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
