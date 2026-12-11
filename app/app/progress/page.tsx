"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowLeft, CalendarDays, Clock3, Plus, ShieldAlert, Trash2 } from "lucide-react";
import { getProgressInsights, getWeeklyReview, PROGRESS_STORAGE_KEY, type TrainingEntry } from "@/lib/progress";

const today = () => {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const emptyForm = () => ({ date: today(), activity: "", durationMinutes: "30", effort: "5", notes: "", discomfort: false });

export default function ProgressPage() {
  const [entries, setEntries] = useState<TrainingEntry[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setEntries(parsed.filter((item) => item && typeof item.id === "string" && typeof item.date === "string"));
      }
    } catch {
      setEntries([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(entries));
  }, [entries, loaded]);

  const review = useMemo(() => getWeeklyReview(entries), [entries]);
  const insights = useMemo(() => getProgressInsights(entries), [entries]);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function addEntry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.activity.trim()) return;
    const entry: TrainingEntry = {
      id: crypto.randomUUID(),
      date: form.date,
      activity: form.activity.trim().slice(0, 80),
      durationMinutes: Math.max(1, Math.min(600, Number(form.durationMinutes) || 1)),
      effort: Math.max(1, Math.min(10, Number(form.effort) || 5)),
      notes: form.notes.trim().slice(0, 500),
      discomfort: form.discomfort,
    };
    setEntries((current) => [entry, ...current].sort((a, b) => b.date.localeCompare(a.date)));
    setForm(emptyForm());
    setSaved(true);
  }

  function removeEntry(id: string) {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  }

  if (!loaded) return <main className="min-h-screen bg-[#f7f8f3]" />;

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/80"><div className="shell flex h-[72px] items-center justify-between"><Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link><Link href="/app" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Assessment</Link></div></header>
      <div className="shell max-w-[1080px] pb-20 pt-10 md:pt-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow text-[#718071]">YOUR TRAINING RECORD</p><h1 className="display mt-4 text-5xl font-semibold md:text-[62px]">Progress, with context.</h1><p className="mt-4 max-w-xl text-sm leading-7 text-[#77827a]">Record what you actually did. Stride will summarise your activity and surface simple review prompts without pretending a few numbers can determine your readiness.</p></div><Link href="/app/coach" className="w-fit rounded-full bg-[#244c3b] px-5 py-3 text-xs font-semibold text-white">Discuss progress with coach →</Link></div>

        <section className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><Activity size={18} className="text-[#55745e]"/><p className="mt-4 text-3xl font-semibold tabular-nums">{review.sessions}</p><p className="mt-1 text-xs text-[#77827a]">Sessions this week</p></div>
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><Clock3 size={18} className="text-[#55745e]"/><p className="mt-4 text-3xl font-semibold tabular-nums">{review.minutes}<span className="ml-1 text-sm font-medium">min</span></p><p className="mt-1 text-xs text-[#77827a]">Recorded duration</p></div>
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><CalendarDays size={18} className="text-[#55745e]"/><p className="mt-4 text-3xl font-semibold tabular-nums">{review.averageEffort || "—"}<span className="ml-1 text-sm font-medium">/ 10</span></p><p className="mt-1 text-xs text-[#77827a]">Average effort (RPE)</p></div>
          <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><ShieldAlert size={18} className="text-[#55745e]"/><p className="mt-4 text-3xl font-semibold tabular-nums">{review.discomfortCount}</p><p className="mt-1 text-xs text-[#77827a]">Discomfort flags this week</p></div>
        </section>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <section className="rounded-2xl border border-[#e4e9e0] bg-white p-6 sm:p-7">
            <div><p className="eyebrow text-[#89948c]">SESSION LOG</p><h2 className="mt-3 text-xl font-semibold">Add a completed session</h2><p className="mt-2 text-xs leading-6 text-[#89948c]">Log training, skill practice, conditioning or recovery. Record only what happened.</p></div>
            <form onSubmit={addEntry} className="mt-6 space-y-4">
              <div><label htmlFor="activity" className="text-xs font-semibold">Activity</label><input id="activity" required maxLength={80} value={form.activity} onChange={(e)=>update("activity",e.target.value)} placeholder="e.g. Easy run, boxing technique, strength" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div>
              <div className="grid grid-cols-2 gap-3"><div><label htmlFor="session-date" className="text-xs font-semibold">Date</label><input id="session-date" required type="date" value={form.date} max={today()} onChange={(e)=>update("date",e.target.value)} className="mt-2 w-full rounded-xl border border-[#e2e8df] px-3 py-3 text-sm"/></div><div><label htmlFor="duration" className="text-xs font-semibold">Duration (minutes)</label><input id="duration" required type="number" min="1" max="600" value={form.durationMinutes} onChange={(e)=>update("durationMinutes",e.target.value)} className="mt-2 w-full rounded-xl border border-[#e2e8df] px-3 py-3 text-sm"/></div></div>
              <div><label htmlFor="effort" className="flex items-center justify-between text-xs font-semibold"><span>Perceived effort (RPE)</span><span className="text-[#55745e]">{form.effort}/10</span></label><input id="effort" type="range" min="1" max="10" value={form.effort} onChange={(e)=>update("effort",e.target.value)} className="mt-3 w-full accent-[#315b45]"/><div className="flex justify-between text-[10px] text-[#89948c]"><span>Very easy</span><span>Maximum effort</span></div></div>
              <div><label htmlFor="notes" className="text-xs font-semibold">Notes <span className="font-normal text-[#89948c]">Optional</span></label><textarea id="notes" maxLength={500} rows={3} value={form.notes} onChange={(e)=>update("notes",e.target.value)} placeholder="How did it feel? Anything worth remembering?" className="mt-2 w-full rounded-xl border border-[#e2e8df] px-4 py-3 text-sm outline-none focus:border-[#315b45]"/></div>
              <label className="flex items-start gap-3 rounded-xl border border-[#ead8c3] bg-[#fbf6ef] p-4 text-xs leading-5 text-[#80552d]"><input type="checkbox" checked={form.discomfort} onChange={(e)=>update("discomfort",e.target.checked)} className="mt-0.5 accent-[#80552d]"/><span>I experienced pain or unusual discomfort during or after this session. This is a flag for review, not a diagnosis.</span></label>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#244c3b] px-5 py-3.5 text-xs font-semibold text-white hover:bg-[#183b2c]"><Plus size={15}/> Save session</button>
              {saved && <p role="status" className="text-xs text-[#55745e]">Session saved on this device.</p>}
            </form>
          </section>

          <div className="space-y-7">
            <section><div className="mb-4 flex items-center justify-between"><div><p className="eyebrow text-[#89948c]">WEEKLY REVIEW</p><h2 className="mt-2 text-xl font-semibold">What your log is showing</h2></div><span className="text-[10px] text-[#89948c]">Monday–Sunday</span></div><div className="space-y-3">{insights.map((item)=> <article key={item.title} className={`rounded-2xl border p-5 ${item.tone==="caution" ? "border-[#ead8c3] bg-[#fbf6ef]" : "border-[#e4e9e0] bg-white"}`}><p className="text-sm font-semibold">{item.title}</p><p className="mt-2 text-xs leading-6 text-[#77827a]">{item.detail}</p></article>)}</div></section>
            <section><div className="mb-4 flex items-center justify-between"><div><p className="eyebrow text-[#89948c]">RECENT ACTIVITY</p><h2 className="mt-2 text-xl font-semibold">Your sessions</h2></div><span className="text-[10px] text-[#89948c]">{entries.length} logged</span></div><div className="overflow-hidden rounded-2xl border border-[#e4e9e0] bg-white">{entries.length ? entries.slice(0,12).map((entry,index)=><div key={entry.id} className={`flex items-start gap-3 px-4 py-4 sm:px-5 ${index ? "border-t border-[#edf0e9]" : ""}`}><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{entry.activity}</p><p className="mt-1 text-[11px] text-[#89948c]">{entry.date} · {entry.durationMinutes} min · RPE {entry.effort}/10</p>{entry.notes && <p className="mt-2 text-xs leading-5 text-[#77827a]">{entry.notes}</p>}{entry.discomfort && <p className="mt-2 text-[11px] font-semibold text-[#94643a]">Discomfort reported</p>}</div><button type="button" onClick={()=>removeEntry(entry.id)} aria-label={`Delete ${entry.activity} entry`} className="rounded-lg p-2 text-[#9aa39c] hover:bg-[#f7f8f3] hover:text-[#80552d]"><Trash2 size={15}/></button></div>) : <div className="p-7 text-center"><p className="text-sm font-semibold">Your training log starts here.</p><p className="mt-2 text-xs text-[#89948c]">Add a session to begin building a useful picture of your routine.</p></div>}</div></section>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-[11px] leading-6 text-[#9aa39c]">Your log is stored in this browser on this device and is not synced to an account. Weekly comparisons are descriptive, not clinical assessments or validated training-load prescriptions. Stop exercising if you experience pain or unusual symptoms and seek appropriate professional advice.</p>
      </div>
    </main>
  );
}
