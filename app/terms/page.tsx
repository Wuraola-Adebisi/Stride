import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using Stride's fitness planning and progress tools.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use | Stride",
    description: "Terms for using Stride's fitness planning and progress tools.",
    url: "/terms",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Stride: prepare for what moves you" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Stride",
    description: "Terms for using Stride's fitness planning and progress tools.",
    images: ["/opengraph-image"],
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <div className="shell"><SiteHeader /></div>
      <article className="shell max-w-[760px] pb-24 pt-10 md:pt-16">
        <h1 className="display text-[44px] sm:text-[64px]">Terms of use</h1>
        <p className="mt-5 text-sm leading-7 text-muted">Last updated: 20 December 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-muted">
          <section><h2 className="text-lg font-medium text-ink">1. Using Stride</h2><p className="mt-2">Stride, operated by Stride Lab, helps you organise fitness goals, explore training guidance, review nutrition information and keep a record of your activity. By using Stride, you agree to use the service responsibly and in accordance with these terms.</p></section>
          <section><h2 className="text-lg font-medium text-ink">2. Health and exercise safety</h2><p className="mt-2">Stride provides general fitness information, not medical advice, diagnosis or medical clearance. Consider your health, experience and circumstances before exercising. Stop if you experience chest pain, faintness, unusual shortness of breath or significant pain, and seek appropriate medical help. Speak with a qualified healthcare professional if you have an injury, health concern or uncertainty about exercise. Endurance events, combat sports and competition preparation should be guided by qualified, sport-specific professionals.</p></section>
          <section><h2 className="text-lg font-medium text-ink">3. Training and nutrition guidance</h2><p className="mt-2">Training structures and coach responses are intended to help you think through your preparation and organise your routine. They do not replace an individual assessment or supervision from a qualified coach. Food entries provide estimated nutrition information; check the product, recipe and serving you actually consume. For individual nutrition needs, consult a qualified sports dietitian or healthcare professional.</p></section>
          <section><h2 className="text-lg font-medium text-ink">4. Your information</h2><p className="mt-2">Your assessment, profile and training log are saved in your browser. When you use the coach or food search, the information needed to provide the requested response is sent to Stride's server. See the <a className="font-medium text-brand underline underline-offset-2" href="/privacy">Privacy Notice</a> for details about storage and use.</p></section>
          <section><h2 className="text-lg font-medium text-ink">5. Results and responsibility</h2><p className="mt-2">Your results depend on your circumstances, consistency, health, training environment and other factors. Stride does not promise a particular race time, competition result, strength gain, body composition or rate of progress. You are responsible for deciding whether and how to act on the information provided, and for seeking professional guidance when appropriate.</p></section>
          <section><h2 className="text-lg font-medium text-ink">6. Service updates</h2><p className="mt-2">Stride Lab may update its content, tools and features over time. These terms may also be updated when the service changes. Continued use after an updated version is published means you accept the revised terms.</p></section>
          <section><h2 className="text-lg font-medium text-ink">7. Contact</h2><p className="mt-2">For questions about these terms, contact Stride Lab at <a className="font-medium text-brand underline underline-offset-2" href="mailto:contact@usestridelab.com">contact@usestridelab.com</a>.</p></section>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
