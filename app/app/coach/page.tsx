"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowUp, Bot, LoaderCircle, ShieldCheck } from "lucide-react";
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
    { role: "model", content: "I'm Stride's guided training and preparation assistant. I can help you understand training principles, think through nutrition, and review your logged progress. My replies use built-in guidance rather than a live AI model, and I cannot diagnose symptoms or replace a qualified professional. What are you preparing for?" },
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
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/80"><div className="shell flex h-[72px] items-center justify-between"><Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link><div className="flex items-center gap-4"><Link href="/app/progress" className="text-xs font-semibold text-[#718071]">Progress</Link><Link href="/app" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Assessment</Link></div></div></header>
      <div className="shell grid max-w-[1100px] gap-8 pb-16 pt-10 lg:grid-cols-[.65fr_1.35fr] lg:pt-14">
        <aside><p className="eyebrow text-[#718071]">STRIDE INTELLIGENCE</p><h1 className="display mt-5 text-5xl font-semibold md:text-[58px]">A better way to think about your training.</h1><p className="mt-6 text-sm leading-7 text-[#69756e]">Ask questions, understand the reasoning behind training principles and explore practical ways to prepare. Your assessment can provide context for the conversation.</p>
          <div className="mt-8 rounded-2xl border border-[#e1e7dc] bg-white p-5"><div className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck size={17} className="text-[#55745e]"/> Safety by design</div><p className="mt-2 text-xs leading-6 text-[#89948c]">Stride is educational, not clinical. It cannot assess symptoms, clear you for exercise, prescribe rehabilitation or replace qualified professional oversight. Your messages are processed by Stride's server to select a built-in guidance response. The feature does not currently send your chat, assessment, athlete profile or training records to an external AI provider.</p></div>
          {assessment && <div className="mt-4 rounded-2xl border border-[#e1e7dc] bg-white p-5"><p className="eyebrow text-[#89948c]">YOUR CONTEXT</p><p className="mt-3 text-sm font-semibold">{assessment.focus}</p><p className="mt-1 text-xs text-[#89948c]">{assessment.experience} experience · {assessment.availability} days / week</p><Link href="/app" className="mt-4 inline-block text-xs font-semibold text-[#315b45]">Update assessment →</Link><Link href="/app/profile" className="mt-2 block text-xs font-semibold text-[#315b45]">{athleteProfile ? "Edit athlete profile" : "Add athlete profile"} →</Link><p className="mt-3 text-[11px] text-[#89948c]">{progress.length} recent training record(s) available to the coach.</p></div>}
        </aside>
        <section className="flex min-h-[680px] flex-col overflow-hidden rounded-[26px] border border-[#e4e9e0] bg-white shadow-[0_20px_70px_rgba(35,62,45,.06)]">
          <div className="flex items-center justify-between border-b border-[#edf0e9] px-5 py-4 sm:px-7"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#244c3b] text-[#d6f36a]"><Bot size={20}/></span><div><p className="text-sm font-semibold">Stride Coach</p><p className="mt-0.5 text-[11px] text-[#89948c]">Training · Nutrition · Preparation</p></div></div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff5dc] px-3 py-1.5 text-[10px] font-semibold text-[#557047]"><span className="h-1.5 w-1.5 rounded-full bg-[#6f914d]"/> Guided responses</span></div>
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
            {messages.map((message,index)=><div key={index} className={`flex ${message.role==="user" ? "justify-end" : "justify-start"}`}><div className={`max-w-[88%] rounded-2xl px-4 py-3.5 text-[13px] leading-6 ${message.role==="user" ? "rounded-br-sm bg-[#244c3b] text-white" : "rounded-bl-sm bg-[#f3f5ef] text-[#34443a]"}`}>{message.content.split("\n").map((line,i)=><p key={i} className={i ? "mt-2" : ""}>{line}</p>)}</div></div>)}
            {loading && <div className="flex justify-start"><div className="flex items-center gap-2 rounded-2xl bg-[#f3f5ef] px-4 py-3 text-xs text-[#718071]"><LoaderCircle size={15} className="animate-spin"/> Thinking through that…</div></div>}
            {error && <div className="rounded-xl border border-[#ead8c3] bg-[#fbf6ef] p-4 text-xs leading-5 text-[#80552d]">{error}<button type="button" onClick={()=>send(undefined,messages[messages.length-1]?.content)} className="ml-2 font-bold underline">Try again</button></div>}
            {messages.length===1 && <div className="pt-2"><p className="mb-3 text-[10px] font-bold uppercase tracking-[.14em] text-[#9aa39c]">A few places to start</p><div className="flex flex-wrap gap-2">{suggestions.map((item)=><button type="button" key={item} onClick={()=>send(undefined,item)} className="rounded-full border border-[#e3e9df] px-3.5 py-2 text-left text-[11px] text-[#637168] transition hover:border-[#9bad9a] hover:bg-[#f7f9f4]">{item}</button>)}</div></div>}
          </div>
          <form onSubmit={send} className="border-t border-[#edf0e9] p-4 sm:p-5"><div className="flex items-end gap-3 rounded-2xl border border-[#e2e8df] bg-[#fbfcf9] p-2 pl-4 focus-within:border-[#9bad9a]"><textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}} rows={2} maxLength={1500} placeholder="Ask about your training, nutrition or preparation…" className="max-h-32 min-h-[48px] flex-1 resize-y bg-transparent py-2 text-sm outline-none placeholder:text-[#a0aaa2]" /><button type="submit" disabled={!input.trim()||loading} aria-label="Send message" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#244c3b] text-white transition hover:bg-[#183b2c] disabled:cursor-not-allowed disabled:opacity-40"><ArrowUp size={18}/></button></div><div className="mt-2 flex items-center justify-between px-1 text-[10px] text-[#9aa39c]"><span>Built-in guidance, not a live AI coach. Verify important decisions with a qualified professional.</span><span>{input.length}/1500</span></div></form>
        </section>
      </div>
    </main>
  );
}
