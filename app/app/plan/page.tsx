"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, Dumbbell, Footprints, HeartPulse, Info, Moon, ShieldAlert, Waves } from "lucide-react";
import { buildProgramme, defaultAssessment, type Assessment } from "@/lib/plan";

const icons = { Training: Dumbbell, Recovery: Moon, Skill: Waves };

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

  if (!loaded) return <main className="min-h-screen bg-[#f7f8f3]" />;

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/70"><div className="shell flex h-[72px] items-center justify-between"><Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link><Link href="/app" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071] hover:text-[#17231f]"><ArrowLeft size={14}/> Assessment</Link></div></header>
      <div className="shell max-w-[980px] pb-20 pt-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow text-[#718071]">YOUR TRAINING STRUCTURE</p><h1 className="display mt-4 text-5xl font-semibold md:text-[62px]">{programme.title}.</h1><p className="mt-4 text-sm text-[#77827a]">{assessment.focus} · {assessment.experience} experience · {assessment.availability} days available</p></div><span className="w-fit rounded-full bg-[#eff5dc] px-4 py-2 text-[11px] font-bold text-[#557047]">STARTING STRUCTURE</span></div>

        <div className="mt-5"><Link href="/app/sport-guide" className="inline-flex items-center gap-2 text-xs font-semibold text-[#315b45] hover:text-[#17231f]">Understand the demands of your sport <ArrowRight size={14}/></Link></div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><CalendarDays size={18} className="text-[#55745e]"/><p className="mt-4 text-2xl font-semibold">{assessment.availability}</p><p className="mt-1 text-sm font-semibold">Available days</p><p className="mt-1 text-xs text-[#89948c]">Per week</p></div>
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><Clock3 size={18} className="text-[#55745e]"/><p className="mt-4 text-2xl font-semibold">{assessment.sessionLength}</p><p className="mt-1 text-sm font-semibold">Session window</p><p className="mt-1 text-xs text-[#89948c]">Minutes available</p></div>
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><HeartPulse size={18} className="text-[#55745e]"/><p className="mt-4 text-2xl font-semibold">{assessment.experience === "new" ? "Foundations" : assessment.experience === "some" ? "Consistency" : assessment.experience === "regular" ? "Development" : "Performance"}</p><p className="mt-1 text-sm font-semibold">Training emphasis</p><p className="mt-1 text-xs text-[#89948c]">Based on your experience</p></div>
        </div>

        {blocked ? <section className="mt-9 rounded-2xl border border-[#ead8c3] bg-[#fbf6ef] p-6 sm:p-8"><div className="flex items-center gap-2 text-sm font-semibold text-[#80552d]"><ShieldAlert size={18}/> {requiresSpecialist ? "Specialist planning required" : "Professional review recommended"}</div>{requiresSpecialist ? <><h2 className="mt-4 text-xl font-semibold text-[#493b2d]">{assessment.focus === "first bout" ? "A first sanctioned bout needs coach-led preparation." : "A triathlon needs a discipline-specific preparation plan."}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#876d50]">{assessment.focus === "first bout" ? "This general template cannot assess technical skill, defensive ability, contact readiness, competition rules or medical suitability. Work with a qualified combat-sport coach and relevant healthcare professionals. Stride will not generate a fight camp, sparring progression or weight-cut plan." : "This general template does not account for swim, bike and run discipline balance, transition skills, event distance, open-water safety, fuelling practice or cumulative training load. We will not present it as an appropriate event plan. Work with a qualified triathlon coach and healthcare professional to establish a safe baseline and build your event-specific programme."}</p></> : <><h2 className="mt-4 text-xl font-semibold text-[#493b2d]">We should not generate a training schedule yet.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#876d50]">You indicated an injury, symptom, health concern or uncertainty that may affect exercise. Please discuss exercise suitability and any necessary modifications with a qualified healthcare professional before starting. Stride cannot assess or clear you medically.</p></>}<Link href="/app" className="mt-6 inline-flex rounded-full bg-[#244c3b] px-5 py-3 text-xs font-semibold text-white">Review my assessment</Link></section> : <>
          <section className="mt-9 rounded-2xl bg-[#244c3b] p-6 text-white sm:p-7"><p className="eyebrow text-[#d6f36a]">THE TRAINING PRINCIPLE</p><p className="mt-3 max-w-3xl text-sm leading-7 text-white/80">{programme.principle}</p></section>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_.65fr]">
            <section><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold tracking-tight">Your weekly structure</h2><span className="text-[11px] text-[#89948c]">Based on your availability</span></div><div className="overflow-hidden rounded-2xl border border-[#e4e9e0] bg-white">{programme.sessions.map(({day,name,detail,duration,category},i)=>{const Icon=icons[category];return <div key={day} className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${i!==programme.sessions.length-1 ? "border-b border-[#edf0e9]" : ""}`}><span className="w-9 text-[10px] font-bold tracking-wider text-[#89948c]">{day}</span><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${category==="Training" ? "bg-[#edf3e9] text-[#45634d]" : category==="Skill" ? "bg-[#f4f0e7] text-[#92774b]" : "bg-[#f0f1ed] text-[#89948c]"}`}><Icon size={17}/></span><div className="min-w-0 flex-1"><p className="text-[13px] font-semibold">{name}</p><p className="mt-1 text-[11px] leading-5 text-[#89948c]">{detail}</p></div><span className="whitespace-nowrap text-[11px] font-medium text-[#718071]">{duration}</span></div>})}</div></section>
            <aside className="space-y-4">
              <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><div className="flex items-center gap-2 text-sm font-semibold"><Info size={16} className="text-[#55745e]"/> How to use this</div><p className="mt-3 text-xs leading-6 text-[#77827a]">Treat this as a starting structure, not a fixed prescription. Your actual exercise selection, intensity and progression should reflect your ability, equipment, environment and recovery. If a session causes pain or unusual symptoms, stop and seek appropriate advice.</p></div>
              <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><div className="flex items-center gap-2 text-sm font-semibold"><Footprints size={16} className="text-[#55745e]"/> Progress gradually</div><p className="mt-3 text-xs leading-6 text-[#77827a]">Do not increase duration, intensity and frequency all at once. Repeat a manageable week until it feels well tolerated before considering a change.</p></div>
              <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><div className="flex items-center gap-2 text-sm font-semibold"><HeartPulse size={16} className="text-[#55745e]"/> Recovery matters</div><p className="mt-3 text-xs leading-6 text-[#77827a]">Sleep, adequate food, hydration and rest influence adaptation. Persistent fatigue, worsening pain or declining performance are reasons to reassess the load.</p></div>
            </aside>
          </div>
        </>}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e9e0] pt-7"><Link href="/app" className="text-xs font-semibold text-[#718071] hover:text-[#17231f]">← Edit assessment</Link><span className="text-[11px] text-[#89948c]">Saved on this device · Not synced to an account</span></div>
        <p className="mt-8 max-w-3xl text-[11px] leading-6 text-[#9aa39c]">Stride's current programme templates are educational starting points. They are not medical advice, medical clearance, or a substitute for a qualified coach. The current build does not calculate personalised calorie targets, ideal body weight, event readiness or sport-specific periodisation.</p>
      </div>
    </main>
  );
}
