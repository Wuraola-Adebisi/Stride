"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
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

  if (!loaded) return <main className="min-h-screen bg-[#f7f8f3]" />;
  const guide = getSportIntelligence(assessment);

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/80">
        <div className="shell flex h-[72px] items-center justify-between">
          <Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link>
          <Link href="/app/plan" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Training structure</Link>
        </div>
      </header>

      <div className="shell max-w-[1040px] pb-20 pt-12">
        <p className="eyebrow text-[#718071]">SPORT-SPECIFIC INTELLIGENCE</p>
        <h1 className="display mt-4 text-5xl font-semibold md:text-[64px]">{guide.title}.</h1>
        <p className="mt-5 max-w-[760px] text-sm leading-7 text-[#69756e]">{guide.demand}</p>

        <section className="mt-8 rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8"><p className="eyebrow text-[#89948c]">YOUR EVENT CONTEXT</p><div className="mt-4 grid gap-4 sm:grid-cols-3"><div><p className="text-[11px] text-[#89948c]">Format or outcome</p><p className="mt-1 text-sm font-semibold">{assessment.eventFormat || "Not specified"}</p></div><div><p className="text-[11px] text-[#89948c]">Current baseline</p><p className="mt-1 text-sm font-semibold">{assessment.currentBaseline || "Not provided"}</p></div><div><p className="text-[11px] text-[#89948c]">Coach access</p><p className="mt-1 text-sm font-semibold">{assessment.coachAccess || "Not specified"}</p></div></div><p className="mt-4 text-xs text-[#89948c]">Edit these details in your <Link href="/app" className="font-semibold text-[#315b45]">assessment</Link> at any time.</p></section>

        <section className="mt-5 rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8">
          <p className="eyebrow text-[#89948c]">WHAT PREPARATION INVOLVES</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {guide.disciplines.map((item) => (
              <article key={item.name} className="flex gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#55745e]"/>
                <div><h2 className="text-sm font-semibold">{item.name}</h2><p className="mt-1 text-xs leading-6 text-[#77827a]">{item.purpose}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8">
            <p className="eyebrow text-[#89948c]">BASELINE INFORMATION</p>
            <h2 className="mt-3 text-xl font-semibold">What matters before a plan.</h2>
            <ul className="mt-6 space-y-4">{guide.baseline.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-[#637168]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8ba64d]"/>{item}</li>)}</ul>
            <p className="mt-5 text-xs leading-6 text-[#89948c]">You do not need to attempt a maximal test or push through discomfort to complete your baseline.</p>
          </div>
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8">
            <p className="eyebrow text-[#89948c]">HOW PREPARATION DEVELOPS</p>
            <h2 className="mt-3 text-xl font-semibold">A staged approach.</h2>
            <div className="mt-6 space-y-5">{guide.phases.map((phase, index) => <div key={phase.name} className="flex gap-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eff5dc] text-[11px] font-bold text-[#557047]">{index + 1}</span><div><h3 className="text-sm font-semibold">{phase.name}</h3><p className="mt-1 text-xs leading-6 text-[#77827a]">{phase.focus}</p></div></div>)}</div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-[#ead8c3] bg-[#fbf6ef] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#80552d]"><ShieldAlert size={17}/> Professional oversight</div>
          <p className="mt-3 text-sm leading-7 text-[#876d50]">{guide.oversight}</p>
          <div className="mt-5 border-t border-[#eadfce] pt-5">
            <p className="text-xs font-semibold text-[#80552d]">Important limits</p>
            <ul className="mt-3 space-y-2">{guide.avoid.map((item) => <li key={item} className="text-xs leading-6 text-[#876d50]">• {item}</li>)}</ul>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/app/coach" className="inline-flex items-center gap-2 rounded-full bg-[#244c3b] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#183b2c]">Discuss my preparation <ArrowRight size={16}/></Link>
          <Link href="/app/profile" className="inline-flex items-center gap-2 rounded-full border border-[#dfe5d9] bg-white px-6 py-3.5 text-sm font-semibold text-[#315b45]">Complete athlete profile</Link>
        </div>
        <p className="mt-6 text-[11px] leading-5 text-[#89948c]">This guide is educational. It does not calculate event readiness or create a validated training prescription. Your coach and healthcare professionals should guide high-risk or medically complex preparation.</p>
      </div>
    </main>
  );
}
