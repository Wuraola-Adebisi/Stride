import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fitness preparation, made personal",
  description: "Prepare for your first 5K, a major endurance event, combat sports or a stronger version of yourself. Build a clear plan around your starting point.",
  alternates: { canonical: "/" },
};
import { ArrowDownRight, ArrowRight, Check, CirclePlay, Dumbbell, HeartPulse, MoveUpRight, ShieldCheck, Sparkles, Timer, Waves } from "lucide-react";

const goals = [
  { number: "01", title: "Your first big run", detail: "Build the endurance, confidence and consistency to reach your first 5K, 10K or marathon.", icon: Timer },
  { number: "02", title: "Step into the ring", detail: "Prepare for boxing and combat sports with structured conditioning and skill practice.", icon: Waves },
  { number: "03", title: "Change how you train", detail: "Build strength, improve body composition and create a routine that holds up.", icon: Dumbbell },
  { number: "04", title: "Push your performance", detail: "Bring more structure to training, recovery and the goals you're already chasing.", icon: HeartPulse },
];

const steps = [
  ["01", "Tell us what you're working towards", "Share your goal, experience, schedule and the things that shape your training."],
  ["02", "Get a plan built around you", "A clear programme brings training, nutrition and recovery into one place."],
  ["03", "Make progress with direction", "Track your work, understand what's changing and adjust your next steps."],
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="shell flex h-[82px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Stride home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#244c3b] text-[#d6f36a]"><MoveUpRight size={20} strokeWidth={2.5}/></span>
          <span className="text-[21px] font-bold tracking-[-0.06em]">stride<span className="text-[#8b9a8e]">.</span></span>
        </Link>
        <nav className="hidden items-center gap-9 text-[13px] font-medium text-[#536159] md:flex">
          <a href="#how-it-works" className="transition hover:text-[#17231f]">How it works</a>
          <a href="#goals" className="transition hover:text-[#17231f]">Your goals</a>
          <a href="#approach" className="transition hover:text-[#17231f]">Our approach</a>
          <Link href="/app/coach" className="transition hover:text-[#17231f]">Guided coach</Link>
          <Link href="/app/nutrition" className="transition hover:text-[#17231f]">Food data</Link>
          <Link href="/app/progress" className="transition hover:text-[#17231f]">Progress</Link>
          <Link href="/app/profile" className="transition hover:text-[#17231f]">Athlete profile</Link>
          <Link href="/app/sport-guide" className="transition hover:text-[#17231f]">Sport guide</Link>
        </nav>
        <Link href="/app" className="inline-flex items-center gap-2 rounded-full bg-[#244c3b] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#183b2c]">
          Get started <ArrowRight size={15}/>
        </Link>
      </header>

      <section className="shell relative pb-24 pt-14 md:pb-32 md:pt-24">
        <div className="hero-orb pointer-events-none absolute -right-48 -top-24 h-[620px] w-[620px] rounded-full"/>
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
          <div className="max-w-[620px]">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#dfe5d9] bg-white/75 px-3.5 py-2 text-[11px] font-semibold text-[#536159]">
              <span className="h-2 w-2 rounded-full bg-[#8ba64d]"/> PERSONAL TRAINING, WITH A PLAN
            </div>
            <h1 className="display max-w-[650px] text-[clamp(54px,7.4vw,92px)] font-semibold">
              Big goals.<br/><span className="text-[#52745e]">Clear direction.</span>
            </h1>
            <p className="mt-8 max-w-[480px] text-[17px] leading-[1.75] text-[#69756e]">
              Whether it&apos;s your first marathon, first boxing match or a stronger version of yourself, know what to do next.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/app" className="inline-flex items-center gap-3 rounded-full bg-[#244c3b] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#244c3b]/15 transition hover:-translate-y-0.5 hover:bg-[#183b2c]">
                Build my plan <ArrowRight size={17}/>
              </Link>
              <a href="#how-it-works" className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[#536159] hover:text-[#17231f]">
                See how it works <ArrowDownRight size={16}/>
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#e3e8df] pt-6 text-[11px] font-medium text-[#77827a]">
              <span className="flex items-center gap-2"><Check size={14} className="text-[#52745e]"/> Built around your starting point</span>
              <span className="flex items-center gap-2"><Check size={14} className="text-[#52745e]"/> Training, nutrition and recovery</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -left-10 top-12 h-24 w-24 rounded-full border border-[#d6dfd2]"/>
            <div className="relative rounded-[30px] border border-[#e1e7dc] bg-white p-5 shadow-[0_32px_90px_rgba(35,62,45,.13)] sm:p-7">
              <div className="flex items-center justify-between">
                <div><p className="eyebrow text-[#8a968d]">YOUR NEXT CHAPTER</p><p className="mt-1 text-lg font-semibold tracking-tight">The first 10K</p></div>
                <span className="rounded-full bg-[#f1f5e8] px-3 py-1.5 text-[10px] font-bold text-[#557047]">YOUR PLAN</span>
              </div>
              <div className="mt-7 rounded-2xl bg-[#244c3b] p-5 text-white">
                <div className="flex items-start justify-between">
                  <div><p className="text-xs text-white/60">A steady start</p><p className="mt-1 text-[34px] font-semibold tracking-[-.06em]">8 weeks</p></div>
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[#d6f36a] text-[#244c3b]"><MoveUpRight size={21}/></div>
                </div>
                <div className="mt-7 flex items-end justify-between text-xs text-white/65"><span>Preparation progress</span><span className="font-semibold text-white">Week 2 of 8</span></div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full w-1/4 rounded-full bg-[#d6f36a]"/></div>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between"><p className="text-sm font-semibold">This week</p><p className="text-[11px] text-[#89948c]">Example schedule</p></div>
                <div className="mt-4 space-y-3">
                  {[["MON","Easy run","25 min · Comfortable pace","bg-[#edf3e9]"],["WED","Build your base","Run / walk · 30 min","bg-[#f4f0e7]"],["SAT","Long easy session","35 min · Recovery focus","bg-[#edf3e9]"]].map(([day,title,detail,color])=>(
                    <div key={day} className="flex items-center gap-3">
                      <span className="w-9 text-[10px] font-bold tracking-wider text-[#929c94]">{day}</span>
                      <span className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}><Timer size={17} className="text-[#45634d]"/></span>
                      <div className="min-w-0 flex-1"><p className="text-[13px] font-semibold">{title}</p><p className="mt-0.5 text-[11px] text-[#89948c]">{detail}</p></div>
                      <Check size={15} className="text-[#9bab8e]"/>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-[#edf0e9] pt-4 text-[10px] text-[#89948c]"><ShieldCheck size={14}/> A plan should adapt to you, not the other way around.</div>
            </div>
            <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl border border-[#e5e9e1] bg-white px-4 py-3 shadow-xl shadow-[#244c3b]/10 sm:-right-8">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#eff5dc] text-[#557047]"><Sparkles size={17}/></span>
              <div><p className="text-[11px] font-semibold">Progress with purpose</p><p className="mt-0.5 text-[10px] text-[#89948c]">One considered step at a time</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="goals" className="bg-[#eef1e9] py-24 md:py-28">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="eyebrow text-[#718071]">START WHERE YOU ARE</p><h2 className="display mt-5 max-w-[570px] text-5xl font-semibold md:text-[64px]">A goal worth showing up for.</h2></div>
            <p className="max-w-[340px] pb-1 text-sm leading-7 text-[#69756e]">Different goals demand different preparation. Your plan should reflect that from day one.</p>
          </div>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map(({number,title,detail,icon:Icon})=>(
              <article key={number} className="group flex min-h-[245px] flex-col rounded-2xl border border-[#dfe5da] bg-white/70 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-[#244c3b]/5">
                <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-[#9aa59b]">{number}</span><Icon size={19} strokeWidth={1.6} className="text-[#55745e]"/></div>
                <h3 className="mt-10 text-[19px] font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-[13px] leading-6 text-[#77827a]">{detail}</p>
                <div className="mt-auto flex justify-end pt-5 text-[#55745e] opacity-0 transition group-hover:opacity-100"><MoveUpRight size={17}/></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="shell py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="eyebrow text-[#718071]">A BETTER WAY TO PREPARE</p><h2 className="display mt-5 text-5xl font-semibold md:text-[64px]">A plan that starts with you.</h2><p className="mt-7 max-w-[360px] text-sm leading-7 text-[#69756e]">No copy-and-paste routines. No guessing what comes next. Just a thoughtful framework for the work ahead.</p><Link href="/app" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#315b45]">Find your starting point <ArrowRight size={16}/></Link></div>
          <div className="space-y-0">
            {steps.map(([number,title,detail])=>(
              <div key={number} className="grid grid-cols-[54px_1fr] gap-5 border-b border-[#e5e9e1] py-8 first:pt-0">
                <span className="pt-1 text-xs font-bold text-[#8b9a8e]">{number}</span>
                <div><h3 className="text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 max-w-[450px] text-sm leading-7 text-[#77827a]">{detail}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-[#244c3b] py-24 text-white md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <div><p className="eyebrow text-[#c3d1bd]">SMART SUPPORT. REAL-WORLD PROGRESS.</p><h2 className="display mt-5 max-w-[620px] text-5xl font-semibold md:text-[68px]">Technology can guide you. Your effort moves you.</h2></div>
          <div><p className="text-[15px] leading-8 text-white/70">Stride brings training structure, useful guidance and progress in one place. It is designed to help you make informed decisions, build consistency and know when to bring a qualified professional into the picture.</p><div className="mt-8 flex items-center gap-3 text-sm font-medium text-[#d6f36a]"><ShieldCheck size={18}/> Built around progress, not shortcuts</div></div>
        </div>
      </section>

      <section className="shell py-24 text-center md:py-32">
        <p className="eyebrow text-[#718071]">YOUR NEXT STEP STARTS HERE</p>
        <h2 className="display mx-auto mt-5 max-w-[760px] text-5xl font-semibold md:text-[76px]">Make the goal real.</h2>
        <p className="mx-auto mt-6 max-w-[440px] text-sm leading-7 text-[#69756e]">Start with where you are. Build towards what you want. We&apos;ll help you find the steps in between.</p>
        <Link href="/app" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#244c3b] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#183b2c]">Start preparing <ArrowRight size={17}/></Link>
      </section>

      <footer className="border-t border-[#e5e9e1]">
        <div className="shell flex flex-col gap-5 py-8 text-[11px] text-[#89948c] sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-2 text-base font-bold tracking-[-0.06em] text-[#17231f]"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#244c3b] text-[#d6f36a]"><MoveUpRight size={15}/></span>stride.</Link>
          <p>© {new Date().getFullYear()} Stride. Prepare for what moves you.</p>
          <div className="flex items-center gap-5"><Link href="/privacy" className="hover:text-[#17231f]">Privacy</Link><Link href="/terms" className="hover:text-[#17231f]">Terms</Link><Link href="/app/coach" className="hover:text-[#17231f]">Coach</Link><Link href="/app/nutrition" className="hover:text-[#17231f]">Nutrition</Link><Link href="/app/progress" className="hover:text-[#17231f]">Progress</Link><Link href="/app/profile" className="hover:text-[#17231f]">Athlete profile</Link><Link href="/app/sport-guide" className="hover:text-[#17231f]">Sport guide</Link><span>Fitness guidance, not medical advice.</span></div>
        </div>
      </footer>
    </main>
  );
}
