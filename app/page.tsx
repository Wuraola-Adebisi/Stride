import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/photo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GoalShowcase } from "@/components/home/goal-showcase";
import { Steps } from "@/components/home/steps";
import { Questions } from "@/components/home/questions";
import type { MediaKey } from "@/lib/media";
import { ScrollReveal } from "@/components/home/scroll-reveal";

export const metadata: Metadata = {
  title: "Training plans for your next race, fight or lift",
  description:
    "Tell Stride what you are preparing for and where you are starting from. Get a weekly training structure, a sport guide and a log for the work.",
  alternates: { canonical: "/" },
};

const heroLinks = [
  { href: "/app/plan", label: "Weekly plan" },
  { href: "/app/sport-guide", label: "Sport guide" },
  { href: "/app/nutrition", label: "Food library" },
  { href: "/app/progress", label: "Training log" },
];

const quickGoals = [
  { id: "running", label: "Run" },
  { id: "strength", label: "Lift" },
  { id: "boxing", label: "Box" },
  { id: "performance", label: "Play" },
];

const tools: { href: string; tag: string; title: string; photo: MediaKey }[] = [
  { href: "/app/coach", tag: "Coach", title: "Ask about training, food and recovery", photo: "football" },
  { href: "/app/nutrition", tag: "Food", title: "Look up what is in your meals", photo: "mealPrep" },
  { href: "/app/progress", tag: "Log", title: "Record sessions and review the week", photo: "trackRunner" },
  { href: "/app/profile", tag: "Profile", title: "Add sleep, schedule and background", photo: "stretch" },
];

export default function Home() {
  return (
    <main>
      {/* Hero: white panel on the pitch colour */}
      <div className="bg-brand px-2 pb-2 pt-2 sm:px-4 sm:pb-4 sm:pt-4">
        <section className="rounded-panel bg-surface px-4 pb-4 sm:px-8 sm:pb-8">
          <SiteHeader />
          <div className="grid gap-6 pt-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pt-8">
            <div className="flex flex-col">
              <h1 className="hero-rise display max-w-[620px] text-[clamp(48px,7.4vw,96px)]">Train for the thing you signed up for</h1>
              <p className="hero-rise-2 mt-6 max-w-[460px] text-[17px] leading-7 text-muted">
                A first 5K, a first bout, a heavier squat or a better season. Tell Stride where you&apos;re starting and get a weekly structure you can keep.
              </p>
              <div className="hero-rise-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/app" className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-brand py-1.5 pl-6 pr-1.5 text-[16px] font-medium text-white transition-colors duration-150 hover:bg-brand-deep">
                  Build my plan
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-signal text-ink transition-transform duration-200 group-hover:translate-x-0.5"><ArrowRight size={18} aria-hidden="true" /></span>
                </Link>
                <a href="#how-it-works" className="inline-flex min-h-11 items-center text-[17px] underline decoration-field underline-offset-[6px] transition-colors duration-150 hover:decoration-ink">How it works</a>
              </div>

              <div className="mt-10 flex items-end gap-3 lg:mt-auto lg:pt-12">
                <Photo name="stretch" sizes="200px" className="hidden h-[168px] w-[200px] rounded-card sm:block" />
                <ul className="flex flex-1 gap-2 sm:flex-none" aria-label="Start with a goal">
                  {quickGoals.map((goal) => (
                    <li key={goal.id} className="flex-1 sm:flex-none">
                      <Link
                        href={`/app?goal=${goal.id}`}
                        className="flex min-h-12 items-center justify-center rounded-full border border-ink/80 px-3 text-[15px] transition-colors duration-150 hover:bg-ink hover:text-white sm:h-[168px] sm:w-12 sm:px-0 sm:[writing-mode:vertical-rl] sm:rotate-180"
                      >
                        {goal.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hero-reveal relative h-[420px] overflow-hidden rounded-panel sm:h-[540px] lg:h-auto lg:min-h-[620px]">
              <Photo name="sprintStart" priority sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full hero-photo-motion" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
              <nav aria-label="Workspace tools" className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                <ul className="flex flex-wrap gap-2">
                  {heroLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-11 items-center rounded-full border border-white/80 bg-night/20 px-4 text-[15px] text-white backdrop-blur-sm transition-colors duration-150 hover:bg-surface hover:text-ink">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </div>

      {/* Goals */}
      <section id="goals" className="shell scroll-mt-4 pb-16 pt-[var(--section-space)] md:pb-24">
        <ScrollReveal>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <h2 className="display text-[44px] sm:text-[64px]">Pick a goal, and the week takes its shape</h2>
            <p className="max-w-sm text-[17px] leading-7 text-muted lg:justify-self-end">Different goals load the body differently. The plan should know which one you picked.</p>
          </div>
          <GoalShowcase />
        </ScrollReveal>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="shell scroll-mt-4 border-t border-line pb-[var(--section-space)] pt-[var(--section-space)]">
        <ScrollReveal>
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="display text-[44px] sm:text-[64px]">From first answer to logged session</h2>
            <p className="mt-6 max-w-md text-[17px] leading-7 text-muted">Answer a few questions, review your starting structure, then track the work as you go.</p>
            <Photo name="sparring" sizes="(min-width: 1024px) 460px, 100vw" className="mt-10 hidden h-[300px] w-full max-w-[460px] rounded-panel lg:block" />
          </div>
          <div>
            <Steps />
            <div className="mt-8 flex justify-end">
              <Link href="/app" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-brand">Start step one <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* Tools */}
      <section id="tools" className="shell scroll-mt-4">
        <ScrollReveal className="rounded-panel bg-surface p-4 shadow-panel sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-5 px-2 pt-2 sm:px-0 sm:pt-0">
            <h2 className="display max-w-xl text-[40px] sm:text-[52px]">One workspace for the whole build-up</h2>
            <Link href="/app/plan" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-brand">Open the workspace <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {tools.map((tool) => (
              <li key={tool.href} className="motion-card">
                <Link href={tool.href} className="group relative block h-[240px] overflow-hidden rounded-card sm:h-[340px]">
                  <Photo name={tool.photo} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 h-full w-full transition-transform duration-500 ease-standard group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full sm:right-4 sm:top-4 border border-white/80 bg-night/20 px-3 py-1 text-sm text-white backdrop-blur-sm">{tool.tag}</span>
                  <span className="heading absolute inset-x-4 bottom-4 text-lg text-white sm:inset-x-5 sm:bottom-5 sm:text-[22px]">{tool.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 px-2 text-[15px] leading-6 text-muted sm:ml-auto sm:max-w-sm sm:px-0 sm:text-right">Plan, fuel and track your training in one place.</p>
        </ScrollReveal>
      </section>

      {/* Safety band, split photo */}
      <section className="section shell" aria-labelledby="safety-heading">
        <ScrollReveal className="on-dark relative overflow-hidden rounded-panel bg-night">
          <div className="grid h-[560px] grid-cols-2 sm:h-[600px]">
            <Photo name="laneNumbers" decorative sizes="50vw" className="h-full w-full" />
            <Photo name="liftWoman" decorative sizes="50vw" className="h-full w-full" />
          </div>
          <div className="absolute inset-0 bg-night/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <h2 id="safety-heading" className="display max-w-3xl text-[44px] sm:text-[72px]">Ambitious, never reckless</h2>
            <p className="mt-6 max-w-xl text-[17px] leading-7 text-white/85">
              Some goals need more than a general plan. For triathlon, Ironman and first-bout preparation, Stride points you to qualified coaches. If you report a health concern, it pauses the training schedule and directs you to a healthcare professional.
            </p>
            <Link href="/app" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-signal px-6 text-[15px] font-medium text-ink transition-transform duration-150 hover:-translate-y-0.5">Check your readiness</Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Questions */}
      <section id="questions" className="shell scroll-mt-4 pb-[var(--section-space)]">
        <ScrollReveal><Questions /></ScrollReveal>
      </section>

      {/* Closing banner */}
      <section className="shell pb-4" aria-labelledby="cta-heading">
        <ScrollReveal className="on-dark relative overflow-hidden rounded-panel bg-brand">
          <Photo name="blueTrack" decorative sizes="100vw" className="absolute inset-0 h-full w-full opacity-40" />
          <div className="relative flex flex-col items-start gap-8 px-6 py-16 sm:px-12 md:flex-row md:items-end md:justify-between md:py-20">
            <h2 id="cta-heading" className="display max-w-2xl text-[44px] text-white sm:text-[64px]">Your start line is a few questions away</h2>
            <Link href="/app" className="group inline-flex min-h-[52px] shrink-0 items-center gap-3 rounded-full bg-signal py-1.5 pl-6 pr-1.5 text-[16px] font-medium text-ink">
              Build my plan
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition-transform duration-200 group-hover:translate-x-0.5"><ArrowRight size={18} aria-hidden="true" /></span>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <SiteFooter />
    </main>
  );
}
