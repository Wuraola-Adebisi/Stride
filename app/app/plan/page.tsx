"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Clock3, Footprints, HeartPulse, Info, ShieldAlert } from "lucide-react";
import { buildProgramme, defaultAssessment, type Assessment } from "@/lib/plan";


export default function PlanPage() {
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

  const programme = useMemo(() => buildProgramme(assessment), [assessment]);
  const requiresSpecialist = assessment.focus === "ironman or triathlon" || assessment.focus === "first bout";
  const blocked = assessment.readiness === "review" || requiresSpecialist;

  if (!loaded) return <main className="min-h-screen" />;

  return (
    <main className="min-h-screen">
      <div className="shell max-w-[980px] pb-20 pt-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><h1 className="display text-[40px] sm:text-[56px]">{programme.title}</h1><p className="mt-4 text-sm text-muted">{assessment.focus} · {assessment.experience} experience · {assessment.availability} days available</p></div><span className="w-fit rounded-full bg-brand-soft px-4 py-2 text-sm font-medium text-brand">Starting structure</span></div>

        <div className="mt-5"><Link href="/app/sport-guide" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:text-ink">Understand the demands of your sport <ArrowRight size={14}/></Link></div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          <div className="rounded-card border border-line bg-surface p-5"><CalendarDays size={18} className="text-brand"/><p className="mt-4 text-2xl font-medium">{assessment.availability}</p><p className="mt-1 text-sm font-medium">Available days</p><p className="mt-1 text-sm text-faint">Per week</p></div>
          <div className="rounded-card border border-line bg-surface p-5"><Clock3 size={18} className="text-brand"/><p className="mt-4 text-2xl font-medium">{assessment.sessionLength}</p><p className="mt-1 text-sm font-medium">Session window</p><p className="mt-1 text-sm text-faint">Minutes available</p></div>
          <div className="rounded-card border border-line bg-surface p-5"><HeartPulse size={18} className="text-brand"/><p className="mt-4 text-2xl font-medium">{assessment.experience === "new" ? "Foundations" : assessment.experience === "some" ? "Consistency" : assessment.experience === "regular" ? "Development" : "Performance"}</p><p className="mt-1 text-sm font-medium">Training emphasis</p><p className="mt-1 text-sm text-faint">Based on your experience</p></div>
        </div>

        {blocked ? <section className="mt-9 rounded-card border border-caution-line bg-caution-soft p-6 sm:p-8"><div className="flex items-center gap-2 text-sm font-medium text-caution"><ShieldAlert size={18}/> {requiresSpecialist ? "Specialist planning required" : "Professional review recommended"}</div>{requiresSpecialist ? <><h2 className="mt-4 text-xl font-medium text-ink">{assessment.focus === "first bout" ? "A first sanctioned bout needs coach-led preparation." : "A triathlon needs a discipline-specific preparation plan."}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-caution">{assessment.focus === "first bout" ? "This general template cannot assess technical skill, defensive ability, contact readiness, competition rules or medical suitability. Work with a qualified combat-sport coach and relevant healthcare professionals. Stride will not generate a fight camp, sparring progression or weight-cut plan." : "This general template does not account for swim, bike and run discipline balance, transition skills, event distance, open-water safety, fuelling practice or cumulative training load. We will not present it as an appropriate event plan. Work with a qualified triathlon coach and healthcare professional to establish a safe baseline and build your event-specific programme."}</p></> : <><h2 className="mt-4 text-xl font-medium text-ink">We should not generate a training schedule yet</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-caution">You indicated an injury, symptom, health concern or uncertainty that may affect exercise. Please discuss exercise suitability and any necessary modifications with a qualified healthcare professional before starting. Stride cannot assess or clear you medically.</p></>}<Link href="/app" className="mt-6 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-medium text-white">Review my assessment</Link></section> : <>
          <section className="mt-9 rounded-card bg-brand p-6 text-white sm:p-7"><h2 className="text-base font-medium text-white">The training principle</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-white/80">{programme.principle}</p></section>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_.65fr]">
            <section><div className="mb-5 flex items-center justify-between"><h2 className="heading text-[28px]">Your week</h2><span className="text-sm text-faint">Based on your availability</span></div><ol className="rounded-panel bg-surface px-5 shadow-panel sm:px-7">{programme.sessions.map(({day,name,detail,duration,category},i)=><li key={day} className={`grid grid-cols-[48px_1fr] gap-x-4 py-5 sm:grid-cols-[56px_1fr_auto] sm:items-center ${i!==programme.sessions.length-1 ? "border-b border-line" : ""}`}><span className="tabular pt-1 text-sm text-faint sm:pt-0">{day.charAt(0)+day.slice(1).toLowerCase()}</span><div className="min-w-0"><p className="heading text-[20px] sm:text-[22px]">{name}</p><p className="mt-1.5 text-sm leading-6 text-muted">{detail}</p></div><div className="col-start-2 mt-3 flex gap-2 sm:col-start-3 sm:mt-0 sm:flex-col sm:items-end"><span className={`rounded-full px-3 py-1 text-sm ${category==="Training" ? "bg-brand text-white" : category==="Skill" ? "bg-signal text-ink" : "bg-sunken text-muted"}`}>{category}</span><span className="tabular whitespace-nowrap text-sm text-muted">{duration}</span></div></li>)}</ol></section>
            <aside className="space-y-4">
              <div className="rounded-card border border-line bg-surface p-5"><div className="flex items-center gap-2 text-sm font-medium"><Info size={16} className="text-brand"/> How to use this</div><p className="mt-3 text-sm leading-6 text-muted">Treat this as a starting structure, not a fixed prescription. Your actual exercise selection, intensity and progression should reflect your ability, equipment, environment and recovery. If a session causes pain or unusual symptoms, stop and seek appropriate advice.</p></div>
              <div className="rounded-card border border-line bg-surface p-5"><div className="flex items-center gap-2 text-sm font-medium"><Footprints size={16} className="text-brand"/> Progress gradually</div><p className="mt-3 text-sm leading-6 text-muted">Do not increase duration, intensity and frequency all at once. Repeat a manageable week until it feels well tolerated before considering a change.</p></div>
              <div className="rounded-card border border-line bg-surface p-5"><div className="flex items-center gap-2 text-sm font-medium"><HeartPulse size={16} className="text-brand"/> Recovery matters</div><p className="mt-3 text-sm leading-6 text-muted">Sleep, adequate food, hydration and rest influence adaptation. Persistent fatigue, worsening pain or declining performance are reasons to reassess the load.</p></div>
            </aside>
          </div>
        </>}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7"><Link href="/app" className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink">Edit assessment</Link><span className="text-sm text-faint">Saved on this device · Not synced to an account</span></div>
        <p className="mt-8 max-w-3xl text-sm leading-6 text-faint">Stride's current programme templates are educational starting points. They are not medical advice, medical clearance, or a substitute for a qualified coach. The current build does not calculate personalised calorie targets, ideal body weight, event readiness or sport-specific periodisation.</p>
      </div>
    </main>
  );
}
