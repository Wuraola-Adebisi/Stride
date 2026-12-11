"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, UserRound } from "lucide-react";
import { ATHLETE_PROFILE_KEY, emptyAthleteProfile, type AthleteProfile } from "@/lib/profile";

const fields: { key: keyof AthleteProfile; label: string; hint: string; options: string[] }[] = [
  { key: "trainingEnvironment", label: "Where do you usually train?", hint: "Your usual training setup.", options: ["varies", "gym", "home", "outdoors", "sports club or facility", "multiple locations"] },
  { key: "preferredTime", label: "When do you prefer to train?", hint: "Helps place sessions realistically in your day.", options: ["flexible", "early morning", "morning", "afternoon", "evening", "late evening"] },
  { key: "averageSleep", label: "How much do you usually sleep?", hint: "A rough average is enough.", options: ["under 5 hours", "5–6 hours", "6–7 hours", "7–8 hours", "8+ hours", "varies / not sure"] },
  { key: "recoveryRating", label: "How recovered do you usually feel?", hint: "Your own general impression, not a medical measure.", options: ["well recovered", "mostly okay", "often tired", "frequently run down", "not sure"] },
  { key: "lifeDemand", label: "How demanding is your typical week?", hint: "Consider work, study, caregiving and other commitments.", options: ["light", "moderate", "demanding", "highly variable"] },
];

export default function AthleteProfilePage() {
  const [profile, setProfile] = useState<AthleteProfile>(emptyAthleteProfile);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ATHLETE_PROFILE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AthleteProfile>;
        setProfile({ ...emptyAthleteProfile, ...parsed });
      }
    } catch {
      setProfile(emptyAthleteProfile);
    }
    setLoaded(true);
  }, []);

  function update<K extends keyof AthleteProfile>(key: K, value: AthleteProfile[K]) {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem(ATHLETE_PROFILE_KEY, JSON.stringify(profile));
    setSaved(true);
  }

  if (!loaded) return <main className="min-h-screen bg-[#f7f8f3]" />;

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/80"><div className="shell flex h-[72px] items-center justify-between"><Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link><div className="flex items-center gap-4"><Link href="/app/progress" className="text-xs font-semibold text-[#718071]">Progress</Link><Link href="/app" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Assessment</Link></div></div></header>
      <div className="shell max-w-[900px] pb-20 pt-10 md:pt-14">
        <div className="max-w-[660px]"><p className="eyebrow text-[#718071]">ATHLETE PROFILE</p><h1 className="display mt-4 text-5xl font-semibold md:text-[62px]">The person behind the goal.</h1><p className="mt-4 text-sm leading-7 text-[#77827a]">Your goal is only one part of the picture. Add a little more context about your training background, environment and recovery so Stride can make its guidance more relevant.</p></div>
        <form onSubmit={save} className="mt-9 grid gap-6">
          <section className="rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eff5dc] text-[#557047]"><UserRound size={19}/></span><div><h2 className="text-lg font-semibold">Training background</h2><p className="mt-1 text-xs text-[#89948c]">What have you done so far?</p></div></div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="background" className="text-xs font-semibold">Sports or activities you've done</label><textarea id="background" rows={3} maxLength={240} value={profile.sportBackground} onChange={e=>update("sportBackground",e.target.value)} placeholder="e.g. recreational football, dance, swimming, no formal sports background" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div>
              <div><label htmlFor="activity" className="text-xs font-semibold">What does your current activity look like?</label><textarea id="activity" rows={3} maxLength={240} value={profile.currentActivity} onChange={e=>update("currentActivity",e.target.value)} placeholder="e.g. mostly walking, two gym sessions, occasional weekend cycling" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div>
              <div className="sm:col-span-2"><label htmlFor="weekly" className="text-xs font-semibold">Typical training in a recent week</label><input id="weekly" maxLength={240} value={profile.weeklyTraining} onChange={e=>update("weeklyTraining",e.target.value)} placeholder="e.g. 2 × 30-minute runs and one strength session" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div>
            </div>
          </section>
          <section className="rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold">Performance reference</h2><p className="mt-1 text-xs leading-6 text-[#89948c]">Optional. Add a recent result you already know. Do not attempt a maximal test just to fill this in.</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2"><div><label htmlFor="benchmarkName" className="text-xs font-semibold">What does the result measure?</label><input id="benchmarkName" maxLength={80} value={profile.benchmarkName} onChange={e=>update("benchmarkName",e.target.value)} placeholder="e.g. 5K run, 100m swim, comfortable squat" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div><div><label htmlFor="benchmarkResult" className="text-xs font-semibold">Your recent result</label><input id="benchmarkResult" maxLength={100} value={profile.benchmarkResult} onChange={e=>update("benchmarkResult",e.target.value)} placeholder="e.g. 34 minutes, 2:10 / 100m, 40kg × 8" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div></div>
          </section>
          <section className="rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold">Your training conditions</h2><p className="mt-1 text-xs leading-6 text-[#89948c]">The routine has to fit your actual environment and daily life.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">{fields.map((field)=><div key={field.key}><label htmlFor={field.key} className="text-xs font-semibold">{field.label}</label><p className="mt-1 text-[11px] text-[#89948c]">{field.hint}</p><select id={field.key} value={profile[field.key]} onChange={e=>update(field.key,e.target.value)} className="mt-2 w-full rounded-xl border border-[#e2e8df] bg-white px-4 py-3 text-sm">{field.options.map(option=><option key={option} value={option}>{option.charAt(0).toUpperCase()+option.slice(1)}</option>)}</select></div>)}</div>
            <div className="mt-6"><label htmlFor="constraints" className="text-xs font-semibold">Other practical constraints <span className="font-normal text-[#89948c]">Optional</span></label><textarea id="constraints" rows={3} maxLength={500} value={profile.constraints} onChange={e=>update("constraints",e.target.value)} placeholder="e.g. shift work, travel, limited pool access, shared gym equipment, caring responsibilities" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div>
          </section>
          <div className="flex flex-wrap items-center justify-between gap-4"><p className="max-w-lg text-[11px] leading-5 text-[#89948c]">Optional profile details are stored in this browser. The guided coach uses them on Stride's server to select a built-in response; they are not sent to an external AI provider.</p><div className="flex items-center gap-3"><Link href="/app/coach" className="text-xs font-semibold text-[#315b45]">Go to coach</Link><button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#244c3b] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#183b2c]">Save profile <ArrowRight size={16}/></button></div></div>
          {saved && <p role="status" className="flex items-center gap-2 text-xs font-semibold text-[#55745e]"><Check size={15}/> Athlete profile saved on this device.</p>}
        </form>
      </div>
    </main>
  );
}
