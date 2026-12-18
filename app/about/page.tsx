import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "About Stride Lab",
  description: "Stride Lab builds Stride, a fitness preparation platform for people working towards a physical goal. Learn what Stride does and how it works.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Stride Lab",
    description: "The company and product behind Stride, a goal-led fitness preparation platform.",
    url: "/about",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Stride: prepare for what moves you" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Stride Lab",
    description: "The company and product behind Stride, a goal-led fitness preparation platform.",
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <div className="shell"><SiteHeader /></div>
      <article className="shell max-w-[820px] pb-24 pt-10 md:pt-16">
        <p className="eyebrow">The company behind Stride</p>
        <h1 className="display mt-4 text-[44px] sm:text-[64px]">Preparation should have a starting point.</h1>
        <p className="mt-7 max-w-[680px] text-lg leading-8 text-muted">
          Stride Lab builds Stride, a fitness preparation platform for people working towards a physical goal. That might mean completing a first 5K, preparing for a longer race, building strength, improving body composition or developing sports performance.
        </p>

        <section className="mt-14 border-t border-line pt-8">
          <h2 className="display text-3xl sm:text-4xl">What Stride does</h2>
          <p className="mt-5 text-base leading-8 text-muted">
            Stride helps people turn a fitness goal and their current starting point into a manageable weekly training structure. The product brings a goal and readiness assessment, a starting training structure, sport-specific preparation guides, Stride Coach, a food library with estimated nutrition information, an athlete profile and a training log into one workspace.
          </p>
          <p className="mt-4 text-base leading-8 text-muted">
            It is designed for beginners and people who want more structure around their training. The guidance is a starting point, not a substitute for individual coaching, medical advice or professional sports nutrition support.
          </p>
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-3xl sm:text-4xl">How the current product works</h2>
          <ul className="mt-5 space-y-4 text-base leading-7 text-muted">
            <li><strong className="text-ink">Assessment:</strong> people provide their goal, experience, available training time and readiness information.</li>
            <li><strong className="text-ink">Training structure:</strong> Stride uses those answers to create a starting weekly structure.</li>
            <li><strong className="text-ink">Sport guides:</strong> people can explore preparation considerations for running, triathlon, combat sports, strength and general sports performance.</li>
            <li><strong className="text-ink">Stride Coach:</strong> a rules-based guidance feature helps with general questions about training structure, nutrition, recovery and routines.</li>
            <li><strong className="text-ink">Food library:</strong> a built-in catalogue provides estimated nutrition information for listed foods and servings.</li>
            <li><strong className="text-ink">Progress:</strong> people can record sessions and review basic weekly activity summaries.</li>
          </ul>
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-3xl sm:text-4xl">Our approach to AI</h2>
          <p className="mt-5 text-base leading-8 text-muted">
            The current Stride Coach uses rules-based application logic. It is not currently connected to an external large language model, does not use model inference and does not watch or analyse a person’s movement.
          </p>
          <p className="mt-4 text-base leading-8 text-muted">
            Stride Lab plans to evaluate managed foundation-model services, including Amazon Bedrock, for a future context-aware coaching experience. This is planned work, not a feature currently deployed. Any future AI guidance will need clear safety boundaries and evaluation appropriate to fitness use.
          </p>
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-3xl sm:text-4xl">Safety and responsibility</h2>
          <p className="mt-5 text-base leading-8 text-muted">
            Stride provides general fitness information and starting structures. It does not diagnose conditions, provide medical clearance or guarantee a training outcome. High-demand endurance events and combat-sport competition require qualified, sport-specific coaching and appropriate healthcare oversight. Nutrition figures are estimates, not personalised clinical nutrition advice.
          </p>
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-3xl sm:text-4xl">Contact</h2>
          <p className="mt-5 text-base leading-8 text-muted">
            Stride is the fitness preparation product operated by Stride Lab. For product or company enquiries, contact <a className="font-medium text-brand underline underline-offset-2" href="mailto:contact@usestridelab.com">contact@usestridelab.com</a>.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
            <Link href="/privacy" className="text-brand underline underline-offset-4">Privacy notice</Link>
            <Link href="/terms" className="text-brand underline underline-offset-4">Terms of use</Link>
            <Link href="/" className="text-brand underline underline-offset-4">Explore Stride</Link>
          </div>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
