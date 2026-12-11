import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Dumbbell, Footprints, HeartPulse, Info, Moon, Sparkles, Sun } from "lucide-react";

const sessions = [
  { day: "MON", name: "Easy run / walk", detail: "Build an easy aerobic base", time: "25 min", type: "Run", icon: Footprints },
  { day: "TUE", name: "Rest and reset", detail: "Light mobility if comfortable", time: "10 min", type: "Recovery", icon: Moon },
  { day: "WED", name: "Run / walk intervals", detail: "Keep the effort conversational", time: "30 min", type: "Run", icon: Footprints },
  { day: "THU", name: "Strength basics", detail: "Foundational, controlled movements", time: "20 min", type: "Strength", icon: Dumbbell },
  { day: "FRI", name: "Rest day", detail: "Prioritise sleep and recovery", time: "—", type: "Recovery", icon: Moon },
  { day: "SAT", name: "Long easy session", detail: "Finish feeling you could do more", time: "35 min", type: "Run", icon: Sun },
  { day: "SUN", name: "Gentle mobility", detail: "Optional comfortable movement", time: "10 min", type: "Recovery", icon: HeartPulse },
];

export default function PlanPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-[#e5e9e1] bg-white/70"><div className="shell flex h-[72px] items-center justify-between"><Link href="/" className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></Link><Link href="/app" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071] hover:text-[#17231f]"><ArrowLeft size={14}/> Assessment</Link></div></header>
      <div className="shell max-w-[980px] pb-20 pt-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow text-[#718071]">YOUR TRAINING OVERVIEW</p><h1 className="display mt-4 text-5xl font-semibold md:text-[62px]">The first 10K.</h1><p className="mt-4 text-sm text-[#77827a]">An illustrative beginner running week · Example programme</p></div><span className="w-fit rounded-full bg-[#eff5dc] px-4 py-2 text-[11px] font-bold text-[#557047]">WEEK 01 / 08</span></div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {[["3","Run sessions","Weekly aerobic work"],["1","Strength session","Build a strong foundation"],["3","Recovery days","Rest is part of training"]].map(([value,label,detail])=><div key={label} className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><p className="text-3xl font-semibold tracking-tight">{value}</p><p className="mt-2 text-sm font-semibold">{label}</p><p className="mt-1 text-xs text-[#89948c]">{detail}</p></div>)}
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_.65fr]">
          <section><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold tracking-tight">This week's structure</h2><span className="text-[11px] text-[#89948c]">7-day view</span></div><div className="overflow-hidden rounded-2xl border border-[#e4e9e0] bg-white">{sessions.map(({day,name,detail,time,type,icon:Icon},i)=><div key={day} className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${i!==sessions.length-1 ? "border-b border-[#edf0e9]" : ""}`}><span className="w-9 text-[10px] font-bold tracking-wider text-[#89948c]">{day}</span><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${type==="Run" ? "bg-[#edf3e9] text-[#45634d]" : type==="Strength" ? "bg-[#f4f0e7] text-[#92774b]" : "bg-[#f0f1ed] text-[#89948c]"}`}><Icon size={17}/></span><div className="min-w-0 flex-1"><p className="text-[13px] font-semibold">{name}</p><p className="mt-1 text-[11px] text-[#89948c]">{detail}</p></div><span className="whitespace-nowrap text-[11px] font-medium text-[#718071]">{time}</span></div>)}</div></section>
          <aside className="space-y-4">
            <div className="rounded-2xl bg-[#244c3b] p-6 text-white"><Sparkles size={19} className="text-[#d6f36a]"/><h3 className="mt-5 text-lg font-semibold">Keep the effort easy.</h3><p className="mt-3 text-xs leading-6 text-white/65">Early training is about consistency, not proving how hard you can push. You should be able to speak in full sentences during easy aerobic work.</p></div>
            <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><div className="flex items-center gap-2 text-sm font-semibold"><Info size={16} className="text-[#55745e]"/> Before you begin</div><p className="mt-3 text-xs leading-6 text-[#77827a]">This schedule is illustrative, not an individually assessed prescription. Increase training gradually and seek qualified guidance if you have health concerns, pain or a history of injury.</p></div>
            <div className="rounded-2xl border border-[#e4e9e0] bg-white p-5"><div className="flex items-center gap-2 text-sm font-semibold"><Clock3 size={16} className="text-[#55745e]"/> Weekly check-in</div><p className="mt-3 text-xs leading-6 text-[#77827a]">How did the week feel? A future Stride check-in will use your feedback to inform the next training block.</p><button disabled className="mt-4 w-full rounded-full bg-[#eff1ec] px-4 py-3 text-xs font-semibold text-[#89948c]">Progress check-ins · Coming soon</button></div>
          </aside>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e9e0] pt-7"><Link href="/app" className="text-xs font-semibold text-[#718071] hover:text-[#17231f]">← Back to assessment</Link><span className="inline-flex items-center gap-2 text-[11px] text-[#89948c]"><CheckCircle2 size={14} className="text-[#718e60]"/> Example plan · Not saved</span></div>
      </div>
    </main>
  );
}
