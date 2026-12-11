import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = { title: "Privacy Notice", description: "How Stride handles information in this product prototype.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <div className="shell"><SiteHeader /></div>
      <article className="shell max-w-[760px] pb-24 pt-10 md:pt-16">
        <h1 className="display text-[44px] sm:text-[64px]">Privacy notice</h1>
        <p className="mt-5 text-sm leading-7 text-muted">Last updated: 11 December 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-muted">
          <section><h2 className="text-lg font-medium text-ink">1. About this prototype</h2><p className="mt-2">Stride is an early fitness-preparation product. This notice describes the current prototype and should be read alongside the limitations shown in the product. There are no Stride user accounts or cloud-synchronised fitness profiles in the current build.</p></section>
          <section><h2 className="text-lg font-medium text-ink">2. Information stored in your browser</h2><p className="mt-2">If you complete the assessment, Stride stores your goal, experience, availability, target date, session preferences, readiness response and optional nutrition context (food region, dietary pattern and foods to avoid) in local storage on your device. Your optional athlete profile is also stored locally. It can include sport background, current activity, typical training, an optional performance benchmark, training environment, preferred training time, sleep range, perceived recovery, weekly demands and practical constraints. Completed training records are also stored locally. These can include session date, activity, duration, perceived effort, notes and a pain or unusual-discomfort flag. You can remove individual training records in the progress interface. The browser-storage notice preference is also stored locally. This information is not automatically uploaded to a Stride account. Anyone with access to your browser profile or device may be able to access this local data.</p></section>
          <section><h2 className="text-lg font-medium text-ink">3. AI coaching</h2><p className="mt-2">The current coach uses built-in guidance responses selected by Stride's server. It does not currently send chat messages, assessment details, athlete profile details or training records to an external AI provider. The feature is not a live generative AI service.</p></section>
          <section><h2 className="text-lg font-medium text-ink">4. Food database search</h2><p className="mt-2">Food search runs against a small reference catalogue built into Stride. Search terms are processed by Stride's server and are not sent to USDA or another external food database. Nutrient values are illustrative estimates and may not match a particular variety, recipe or preparation. Do not enter personal or medical information into the food search field.</p></section>
          <section><h2 className="text-lg font-medium text-ink">5. Cookies, analytics and other services</h2><p className="mt-2">The current prototype uses browser local storage for product data and to remember that the browser-storage notice was dismissed. It does not intentionally deploy advertising or analytics cookies. Hosting infrastructure may process standard technical request data. The current coach and food reference features do not call external AI or food-data providers.</p></section>
          <section><h2 className="text-lg font-medium text-ink">6. Your choices</h2><p className="mt-2">You can edit your athlete profile in the profile interface and delete individual training records in the progress interface. You can clear Stride's locally stored assessment, athlete profile, training log and notice preference through your browser's site-data settings. The guided coach uses built-in responses and does not send your assessment context to an external AI provider. Food search terms are processed by Stride's server against its built-in reference catalogue. The current prototype does not provide account-based data access or a complete data export. To clear all Stride data, use your browser's site-data settings. Clearing site data also removes the saved notice preference.</p></section>
          <section><h2 className="text-lg font-medium text-ink">7. Changes and contact</h2><p className="mt-2">This notice will need further updates before Stride introduces accounts, cloud storage, connected wearables, analytics or marketplace services. A named privacy contact and jurisdiction-specific disclosures must be added before commercial launch.</p></section>
          <p className="border-t border-line pt-6 text-sm text-faint">This is a prototype notice, not a final privacy policy. It requires legal review for the jurisdictions in which Stride is offered.</p>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
