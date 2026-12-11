"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { defaultAssessment, type Assessment } from "@/lib/plan";
import { getSportIntelligence } from "@/lib/sport-intelligence";

export default function SportGuidePage() {
  const [assessment, setAssessment] = useState<Assessment>(defaultAssessment);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("stride-assessment");
      if (saved) setAssessment({ ...defaultAssessment, ...JSON.parse(saved) });
    } catch {
      setAssessment(defaultAssessment);
    }
    setLoaded(true);
  }, []);

  if (!loaded) return <main className="min-h-screen" />;
  const guide = getSportIntelligence(assessment);

  return (
    <main className="min-h-screen">

      <div className="shell max-w-[1040px] pb-20 pt-12">
        
        <h1 className="display text-[40px] sm:text-[56px]">{guide.title}</h1>
        <p className="mt-5 max-w-[760px] text-sm leading-7 text-muted">{guide.demand}</p>

        <section className="mt-8 rounded-card border border-line bg-surface p-6 sm:p-8"><h2 className="text-base font-medium text-ink">Your event context</h2><div className="mt-4 grid gap-4 sm:grid-cols-3"><div><p className="text-sm text-faint">Format or outcome</p><p className="mt-1 text-sm font-medium">{assessment.eventFormat || "Not specified"}</p></div><div><p className="text-sm text-faint">Current baseline</p><p className="mt-1 text-sm font-medium">{assessment.currentBaseline || "Not provided"}</p></div><div><p className="text-sm text-faint">Coach access</p><p className="mt-1 text-sm font-medium">{assessment.coachAccess || "Not specified"}</p></div></div><p className="mt-4 text-sm text-faint">Edit these details in your <Link href="/app" className="font-medium text-brand">assessment</Link> at any time.</p></section>

        <section className="mt-5 rounded-card border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-base font-medium text-ink">What preparation involves</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {guide.disciplines.map((item) => (
              <article key={item.name} className="flex gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand"/>
                <div><h2 className="text-sm font-medium">{item.name}</h2><p className="mt-1 text-sm leading-6 text-muted">{item.purpose}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
            
            <h2 className="mt-3 text-xl font-medium">What matters before a plan</h2>
            <ul className="mt-6 space-y-4">{guide.baseline.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"/>{item}</li>)}</ul>
            <p className="mt-5 text-sm leading-6 text-faint">You do not need to attempt a maximal test or push through discomfort to complete your baseline.</p>
          </div>
          <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
            
            <h2 className="mt-3 text-xl font-medium">A staged approach</h2>
            <div className="mt-6 space-y-5">{guide.phases.map((phase, index) => <div key={phase.name} className="flex gap-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-medium text-brand">{index + 1}</span><div><h3 className="text-sm font-medium">{phase.name}</h3><p className="mt-1 text-sm leading-6 text-muted">{phase.focus}</p></div></div>)}</div>
          </div>
        </section>

        <section className="mt-5 rounded-card border border-caution-line bg-caution-soft p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-medium text-caution"><ShieldAlert size={17}/> Professional oversight</div>
          <p className="mt-3 text-sm leading-7 text-caution">{guide.oversight}</p>
          <div className="mt-5 border-t border-caution-line pt-5">
            <p className="text-sm font-medium text-caution">Important limits</p>
            <ul className="mt-3 space-y-2">{guide.avoid.map((item) => <li key={item} className="text-sm leading-6 text-caution">• {item}</li>)}</ul>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/app/coach" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-medium text-white hover:bg-brand-deep">Discuss my preparation <ArrowRight size={16}/></Link>
          <Link href="/app/profile" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-medium text-brand">Complete athlete profile</Link>
        </div>
        <p className="mt-6 text-sm leading-5 text-faint">This guide is educational. It does not calculate event readiness or create a validated training prescription. Your coach and healthcare professionals should guide high-risk or medically complex preparation.</p>
      </div>
    </main>
  );
}
