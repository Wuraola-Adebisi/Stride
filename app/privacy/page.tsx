import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getAiStatus } from "@/lib/ai-status";

export const dynamic = "force-dynamic";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Stride Lab collects, uses and stores information when you use Stride.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Notice | Stride",
    description: "How Stride Lab collects, uses and stores information when you use Stride.",
    url: "/privacy",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Stride: prepare for what moves you" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Notice | Stride",
    description: "How Stride Lab collects, uses and stores information when you use Stride.",
    images: ["/opengraph-image"],
  },
};

export default function PrivacyPage() {
  const ai = getAiStatus();
  return (
    <main className="min-h-screen">
      <div className="shell"><SiteHeader /></div>
      <article className="shell max-w-[760px] pb-24 pt-10 md:pt-16">
        <h1 className="display text-[44px] sm:text-[64px]">Privacy notice</h1>
        <p className="mt-4 text-sm leading-6 text-muted">Stride is a fitness preparation service operated by Stride Lab. Stride Lab is responsible for the information described in this notice.</p>
        <p className="mt-5 text-sm leading-7 text-muted">Last updated: 20 December 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-muted">
          <section><h2 className="text-lg font-medium text-ink">1. Information you add to Stride</h2><p className="mt-2">Your assessment, athlete profile and training log are saved in your browser on the device you use. This can include your goals, training experience, availability, schedule, sport background, performance references, recovery, practical constraints and completed sessions. You can edit your profile and delete individual training entries in Stride. You can remove all locally saved Stride information by clearing this site's data in your browser settings. Anyone with access to your browser profile or device may be able to view information saved there.</p></section>
          <section><h2 className="text-lg font-medium text-ink">2. How Stride uses information</h2><p className="mt-2">When you use the coach, the messages you send and relevant assessment, profile and training-log details are sent to Stride&apos;s server. {ai.modelEnabled ? `Unless a message triggers a fixed safety reply, this information is then sent to Amazon Bedrock${ai.region ? ` in the ${ai.region} region` : ""} to generate a response. Amazon Bedrock does not use inputs or outputs to train the underlying models, and Stride does not store coach conversations on its server. If the model is unavailable, a built-in rules-based response is used instead.` : "A built-in rules-based engine selects the response. This information is not sent to an external AI provider."} When you search for food, your search term is sent to Stride&apos;s server to look up a matching entry in Stride&apos;s built-in food library; it is not sent to a food database provider. Stride does not use this information to create an account or maintain a cloud-synchronised training history. Stride limits request rates and may process your IP address transiently for that purpose.</p></section>
          <section><h2 className="text-lg font-medium text-ink">3. Food information</h2><p className="mt-2">Food search uses Stride's built-in food library. Nutrition figures are estimates for the listed food and serving; actual values vary with ingredients, brand, portion and preparation. Check packaging or a reliable food source when exact figures matter.</p></section>
          <section><h2 className="text-lg font-medium text-ink">4. Cookies and technical information</h2><p className="mt-2">Stride uses browser storage to save your assessment, profile, training log and preference to dismiss the storage notice. Stride does not use advertising or analytics cookies. The hosting provider may process standard technical information, such as request and security logs, to operate and protect the service.</p></section>
          <section><h2 className="text-lg font-medium text-ink">5. Your choices</h2><p className="mt-2">You can update your assessment and profile, remove training entries, or clear all locally stored Stride data through your browser's site-data settings. Clearing site data also removes your saved notice preference. Because Stride does not use user accounts or cloud-synchronised profiles, your locally stored information is managed from the browser where you created it.</p></section>
          <section><h2 className="text-lg font-medium text-ink">6. Contact Stride Lab</h2><p className="mt-2">For questions about this notice or your information, contact Stride Lab at <a className="font-medium text-brand underline underline-offset-2" href="mailto:contact@usestridelab.com">contact@usestridelab.com</a>.</p></section>
          <section><h2 className="text-lg font-medium text-ink">7. Changes to this notice</h2><p className="mt-2">This notice will be updated when Stride's data practices or features change. Please check this page for the latest version.</p></section>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
