"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUp, LoaderCircle, ShieldCheck } from "lucide-react";
import { LogoMark } from "@/components/logo";
import type { Assessment } from "@/lib/plan";
import type { TrainingEntry } from "@/lib/progress";
import { PROGRESS_STORAGE_KEY } from "@/lib/progress";
import { ATHLETE_PROFILE_KEY, type AthleteProfile } from "@/lib/profile";

type Message = { role: "user" | "model"; content: string };

const suggestions = [
  "How should I structure my first month?",
  "What should I eat around training?",
  "How do I balance training with a busy week?",
  "What should I track to measure progress?",
];

export default function CoachPage() {
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [progress, setProgress] = useState<TrainingEntry[]>([]);
  const [athleteProfile, setAthleteProfile] = useState<AthleteProfile | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", content: "Ask me about training structure, food around sessions or what your log is showing. My answers come from Stride's built-in guidance, not a live AI model, and I can't assess symptoms or stand in for a qualified coach. What are you preparing for?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("stride-assessment");
      if (saved) setAssessment(JSON.parse(saved));
      const savedProfile = localStorage.getItem(ATHLETE_PROFILE_KEY);
      if (savedProfile) setAthleteProfile(JSON.parse(savedProfile));
      const log = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (log) {
        const parsed = JSON.parse(log);
        if (Array.isArray(parsed)) setProgress(parsed.slice(0, 14));
      }
    } catch {
      setAssessment(null);
    }
  }, []);

  async function send(event?: FormEvent, text?: string) {
    event?.preventDefault();
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12), assessment, progress, profile: athleteProfile }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The coach could not respond.");
      setMessages((current) => [...current, { role: "model", content: result.answer }]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen">
      <div className="shell grid max-w-[1100px] gap-8 pb-16 pt-10 lg:grid-cols-[.65fr_1.35fr] lg:grid-rows-[auto_1fr] lg:pt-14">
        <div className="lg:col-start-1 lg:row-start-1"><h1 className="display text-[40px] sm:text-[56px]">Talk through your training</h1><p className="mt-6 text-sm leading-7 text-muted">Ask why a session is there, what to eat around it or how to fit training into a heavy week. If you have done the assessment, the coach uses it as context.</p>
          </div>
        <section className="flex min-h-[600px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[680px] flex-col overflow-hidden rounded-panel border border-line bg-surface shadow-panel">
          <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7"><div className="flex items-center gap-3"><LogoMark className="h-10 w-10 shrink-0"/><div><p className="text-sm font-medium">Stride Coach</p><p className="mt-0.5 text-sm text-faint">Training · Nutrition · Preparation</p></div></div><span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-sm font-medium text-brand"><span className="h-1.5 w-1.5 rounded-full bg-brand"/> Guided responses</span></div>
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
            {messages.map((message,index)=><div key={index} className={`flex ${message.role==="user" ? "justify-end" : "justify-start"}`}><div className={`max-w-[88%] rounded-card px-4 py-3.5 text-[15px] leading-6 ${message.role==="user" ? "rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-sunken text-ink"}`}>{message.content.split("\n").map((line,i)=><p key={i} className={i ? "mt-2" : ""}>{line}</p>)}</div></div>)}
            {loading && <div className="flex justify-start"><div className="flex items-center gap-2 rounded-card bg-sunken px-4 py-3 text-sm text-muted"><LoaderCircle size={15} className="animate-spin"/> Finding the right guidance…</div></div>}
            {error && <div className="rounded-field border border-caution-line bg-caution-soft p-4 text-sm leading-5 text-caution">{error}<button type="button" onClick={()=>send(undefined,messages[messages.length-1]?.content)} className="ml-2 font-medium underline">Try again</button></div>}
            {messages.length===1 && <div className="pt-2"><p className="mb-3 text-sm font-medium text-faint">A few places to start</p><div className="flex flex-wrap gap-2">{suggestions.map((item)=><button type="button" key={item} onClick={()=>send(undefined,item)} className="min-h-11 rounded-full border border-line px-4 py-2 text-left text-sm text-muted transition hover:border-field hover:bg-sunken">{item}</button>)}</div></div>}
          </div>
          <form onSubmit={send} className="border-t border-line p-4 sm:p-5"><div className="flex items-end gap-3 rounded-card border border-field bg-sunken p-2 pl-4 focus-within:border-field"><textarea aria-label="Message the coach" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}} rows={2} maxLength={1500} placeholder="Ask about your training, nutrition or preparation…" className="max-h-32 min-h-[48px] flex-1 resize-y bg-transparent py-2 text-sm outline-none placeholder:text-faint" /><button type="submit" disabled={!input.trim()||loading} aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-field bg-brand text-white transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-40"><ArrowUp size={18}/></button></div><div className="mt-2 flex items-center justify-between px-1 text-sm text-faint"><span>Built-in guidance, not a live AI model. Check important decisions with a qualified professional.</span><span>{input.length}/1500</span></div></form>
        </section>
        <aside className="space-y-4 lg:col-start-1 lg:row-start-2" aria-label="About the coach"><div className="rounded-card border border-line bg-surface p-5"><div className="flex items-center gap-2 text-sm font-medium"><ShieldCheck size={17} className="text-brand"/> Safety by design</div><p className="mt-2 text-sm leading-6 text-faint">Stride is educational, not clinical. It cannot assess symptoms, clear you for exercise, prescribe rehabilitation or replace qualified professional oversight. Your messages are processed by Stride's server to select a built-in guidance response. The feature does not currently send your chat, assessment, athlete profile or training records to an external AI provider.</p></div>
          {assessment && <div className="mt-4 rounded-card border border-line bg-surface p-5"><h2 className="text-base font-medium text-ink">Your context</h2><p className="mt-3 text-sm font-medium">{assessment.focus}</p><p className="mt-1 text-sm text-faint">{assessment.experience} experience · {assessment.availability} days / week</p><Link href="/app" className="mt-4 inline-block text-sm font-medium text-brand">Update assessment</Link><Link href="/app/profile" className="mt-2 block text-sm font-medium text-brand">{athleteProfile ? "Edit athlete profile" : "Add athlete profile"}</Link><p className="mt-3 text-sm text-faint">{progress.length} recent training record(s) available to the coach.</p></div>}
        </aside>
      </div>
    </main>
  );
}
