import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getAiStatus } from "@/lib/ai-status";

export const dynamic = "force-dynamic";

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
  const ai = getAiStatus();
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
            <li><strong className="text-ink">Stride Coach:</strong> {ai.modelEnabled ? "answers general questions about training structure, nutrition, recovery and routines, using a foundation model on Amazon Bedrock behind fixed safety checks." : "a rules-based guidance feature helps with general questions about training structure, nutrition, recovery and routines."}</li>
            <li><strong className="text-ink">Food library:</strong> a built-in catalogue provides estimated nutrition information for listed foods and servings.</li>
            <li><strong className="text-ink">Progress:</strong> people can record sessions and review basic weekly activity summaries.</li>
          </ul>
        </section>

        <section className="mt-12 border-t border-line pt-8">
          <h2 className="display text-3xl sm:text-4xl">Our approach to AI</h2>
          {ai.modelEnabled ? (
            <>
              <p className="mt-5 text-base leading-8 text-muted">
                Stride Coach uses a foundation model through Amazon Bedrock{ai.region ? ` in the ${ai.region} region` : ""}. Every message passes a fixed safety screen first. Messages about chest pain, fainting, injury, disordered eating, self-harm or rapid weight cuts get a fixed reply that points to a qualified professional, and the model is not called. For other messages, the model receives the person&apos;s question, their assessment and profile, and their recent training log, with instructions to give general fitness information only{ai.guardrailEnabled ? ", with an Amazon Bedrock Guardrail applied to its input and output" : ""}.
              </p>
              <p className="mt-4 text-base leading-8 text-muted">
                If the model is unavailable, Stride falls back to its built-in rules-based guidance. Every coach reply is labelled as AI-assisted, guided or a safety check. Stride does not use this information to train models, and does not use computer vision or movement analysis.
              </p>
            </>
          ) : (
            <>
              <p className="mt-5 text-base leading-8 text-muted">
                The current Stride Coach uses rules-based application logic behind fixed safety checks. It is not connected to an external large language model, does not use model inference and does not watch or analyse a person&apos;s movement.
              </p>
              <p className="mt-4 text-base leading-8 text-muted">
                The application already includes an Amazon Bedrock integration that can be switched on by configuration. It is not enabled in this deployment, so no coach messages are sent to a model provider.
              </p>
            </>
          )}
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
