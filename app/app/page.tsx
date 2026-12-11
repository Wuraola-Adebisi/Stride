"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, CircleHelp, Dumbbell, Footprints, Heart, ShieldCheck, Sparkles, Timer, Waves } from "lucide-react";

const goalOptions = [
  { id: "running", title: "Run my first race", description: "5K, 10K, half marathon or marathon", icon: Footprints },
  { id: "strength", title: "Build strength", description: "Get stronger and improve body composition", icon: Dumbbell },
  { id: "boxing", title: "Prepare for combat sport", description: "Boxing, kickboxing or martial arts", icon: Waves },
  { id: "performance", title: "Improve performance", description: "Train smarter for an existing sport", icon: Heart },
];

const experienceOptions = [
  { id: "new", title: "I'm starting from scratch", description: "Little or no consistent training experience" },
  { id: "some", title: "I have some experience", description: "I train occasionally or know the basics" },
  { id: "regular", title: "I train regularly", description: "I have a routine and want more structure" },
  { id: "advanced", title: "I'm experienced", description: "I want to improve specific performance outcomes" },
];

export default function StartPage() {
  const [goal, setGoal] = useState("running");
  const [experience, setExperience] = useState("new");
  const [time, setTime] = useState("3-4");
  const [target, setTarget] = useState("");
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const selectedGoal = goalOptions.find((item) => item.id === goal)!;
  const selectedExperience = experienceOptions.find((item) => item.id === experience)!;

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="shell flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#244c3b] text-[#d6f36a]"><ArrowRight size={19}/></span><span className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></span></Link>
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071] hover:text-[#17231f]"><ArrowLeft size={14}/> Back to home</Link>
      </header>

      <div className="shell grid max-w-[1060px] gap-10 pb-20 pt-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16 lg:pt-14">
        <aside className="lg:sticky lg:top-12 lg:h-fit">
          <p className="eyebrow text-[#718071]">YOUR STARTING POINT</p>
          <h1 className="display mt-5 text-[48px] font-semibold md:text-[58px]">Let's make a plan that fits.</h1>
          <p className="mt-6 max-w-[340px] text-sm leading-7 text-[#69756e]">A useful plan starts with understanding you. Tell us a little about your goal and where you're starting from.</p>
          <div className="mt-10 flex items-center gap-3">
            {[1,2,3].map((item)=><span key={item} className={`h-1.5 flex-1 rounded-full ${step >= item ? "bg-[#315b45]" : "bg-[#e1e7dc]"}`}/>)}
          </div>
          <p className="mt-3 text-[11px] font-medium text-[#89948c]">STEP {step} OF 3</p>
          <div className="mt-10 hidden rounded-2xl border border-[#e1e7dc] bg-white p-5 lg:block">
            <div className="flex items-center gap-2 text-xs font-semibold"><ShieldCheck size={16} className="text-[#55745e]"/> Your information stays yours</div>
            <p className="mt-2 text-xs leading-5 text-[#89948c]">This early experience uses sample programme logic. It does not provide medical assessment or replace a qualified coach.</p>
          </div>
        </aside>

        <section className="rounded-[26px] border border-[#e4e9e0] bg-white p-6 shadow-[0_20px_70px_rgba(35,62,45,.06)] sm:p-9">
          {!submitted ? (
            <>
              {step === 1 && <div><p className="eyebrow text-[#8a968d]">FIRST, THE GOAL</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">What are you working towards?</h2><p className="mt-2 text-sm text-[#89948c]">Choose the goal that best describes what you want to achieve.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">{goalOptions.map(({id,title,description,icon:Icon})=><button key={id} onClick={()=>setGoal(id)} className={`rounded-2xl border p-5 text-left transition ${goal===id ? "border-[#315b45] bg-[#f2f6ed] ring-1 ring-[#315b45]" : "border-[#e8ece5] hover:border-[#b9c7b7]"}`}><div className="flex items-center justify-between"><Icon size={20} className={goal===id ? "text-[#315b45]" : "text-[#89948c]"}/><span className={`grid h-5 w-5 place-items-center rounded-full border ${goal===id ? "border-[#315b45] bg-[#315b45] text-white" : "border-[#d9e0d6]"}`}>{goal===id && <Check size={12}/>}</span></div><p className="mt-6 text-[14px] font-semibold">{title}</p><p className="mt-1 text-[11px] leading-5 text-[#89948c]">{description}</p></button>)}</div></div>}

              {step === 2 && <div><p className="eyebrow text-[#8a968d]">YOUR EXPERIENCE</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">Where are you starting from?</h2><p className="mt-2 text-sm text-[#89948c]">There is no right answer. This helps us set a sensible starting point.</p><div className="mt-7 space-y-3">{experienceOptions.map(({id,title,description})=><button key={id} onClick={()=>setExperience(id)} className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition ${experience===id ? "border-[#315b45] bg-[#f2f6ed] ring-1 ring-[#315b45]" : "border-[#e8ece5] hover:border-[#b9c7b7]"}`}><span><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs text-[#89948c]">{description}</span></span><span className={`grid h-5 w-5 place-items-center rounded-full border ${experience===id ? "border-[#315b45] bg-[#315b45] text-white" : "border-[#d9e0d6]"}`}>{experience===id && <Check size={12}/>}</span></button>)}</div></div>}

              {step === 3 && <div><p className="eyebrow text-[#8a968d]">MAKE IT REALISTIC</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">What can your week look like?</h2><p className="mt-2 text-sm text-[#89948c]">A plan should work with your life, not compete with it.</p><div className="mt-8"><label className="text-sm font-semibold" htmlFor="availability">Days available to train each week</label><div className="relative mt-3"><select id="availability" value={time} onChange={(e)=>setTime(e.target.value)} className="w-full appearance-none rounded-xl border border-[#e2e8df] bg-white px-4 py-4 text-sm outline-none focus:border-[#315b45]"><option value="1-2">1–2 days</option><option value="3-4">3–4 days</option><option value="5-6">5–6 days</option><option value="7">Every day (with recovery planned)</option></select><ChevronDown size={17} className="pointer-events-none absolute right-4 top-4 text-[#89948c]"/></div></div><div className="mt-7"><label className="text-sm font-semibold" htmlFor="target">Do you have a target date? <span className="font-normal text-[#89948c]">Optional</span></label><input id="target" type="date" value={target} onChange={(e)=>setTarget(e.target.value)} className="mt-3 w-full rounded-xl border border-[#e2e8df] bg-white px-4 py-4 text-sm outline-none focus:border-[#315b45]"/></div><div className="mt-7 rounded-xl bg-[#f5f7f1] p-4 text-xs leading-6 text-[#748078]"><CircleHelp size={15} className="mb-2 text-[#55745e]"/> We'll ask about health considerations, injuries, equipment, nutrition and other details before recommending a real training programme.</div></div>}

              <div className="mt-10 flex items-center justify-between border-t border-[#edf0e9] pt-6">
                <button onClick={()=>setStep((s)=>Math.max(1,s-1))} disabled={step===1} className="text-sm font-semibold text-[#718071] disabled:opacity-30">Back</button>
                <button onClick={()=>step<3 ? setStep((s)=>s+1) : setSubmitted(true)} className="inline-flex items-center gap-2 rounded-full bg-[#244c3b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#183b2c]">{step===3 ? "Review my starting point" : "Continue"} <ArrowRight size={16}/></button>
              </div>
            </>
          ) : (
            <div className="py-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eff5dc] text-[#557047]"><Sparkles size={22}/></div>
              <p className="eyebrow mt-7 text-[#8a968d]">YOUR STARTING POINT</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">A direction to build on.</h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#77827a]">We've captured your initial preferences. This is a product prototype, so the next step uses an illustrative programme rather than a medically assessed training prescription.</p>
              <div className="mt-8 space-y-3 rounded-2xl bg-[#f5f7f1] p-5">
                <div className="flex justify-between gap-4 text-sm"><span className="text-[#89948c]">Your goal</span><strong>{selectedGoal.title}</strong></div>
                <div className="flex justify-between gap-4 text-sm"><span className="text-[#89948c]">Experience</span><strong>{selectedExperience.title}</strong></div>
                <div className="flex justify-between gap-4 text-sm"><span className="text-[#89948c]">Training days</span><strong>{time} days / week</strong></div>
                <div className="flex justify-between gap-4 text-sm"><span className="text-[#89948c]">Target date</span><strong>{target || "Not set"}</strong></div>
              </div>
              {goal === "running" ? <Link href="/app/plan" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#244c3b] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#183b2c]">Explore an example running plan <ArrowRight size={16}/></Link> : <p className="mt-8 rounded-xl bg-[#f5f7f1] p-4 text-xs leading-6 text-[#748078]">A goal-specific programme preview for this category is part of the next build stage. We have not generated a generic plan that could misrepresent the preparation required.</p>}
              <p className="mt-5 text-[11px] text-[#89948c]">Your answers are currently held in this browser session only and are not saved to an account.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
