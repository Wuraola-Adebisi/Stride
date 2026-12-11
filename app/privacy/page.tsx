import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Privacy Notice", description: "How Stride handles information in this product prototype." };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="shell flex h-[76px] items-center"><Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Back to Stride</Link></header>
      <article className="shell max-w-[760px] pb-24 pt-10">
        <p className="eyebrow text-[#718071]">LEGAL</p><h1 className="display mt-4 text-5xl font-semibold">Privacy notice</h1>
        <p className="mt-5 text-sm leading-7 text-[#77827a]">Last updated: 11 December 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-[#536159]">
          <section><h2 className="text-lg font-semibold text-[#17231f]">1. About this prototype</h2><p className="mt-2">Stride is an early fitness-preparation product. This notice describes the current prototype and should be read alongside the limitations shown in the product. There are no Stride user accounts or cloud-synchronised fitness profiles in the current build.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">2. Information stored in your browser</h2><p className="mt-2">If you complete the assessment, Stride stores your goal, experience, availability, target date, session preferences, readiness response and optional nutrition context (food region, dietary pattern and foods to avoid) in local storage on your device. Completed training records are also stored locally. These can include session date, activity, duration, perceived effort, notes and a pain or unusual-discomfort flag. You can remove individual training records in the progress interface. The cookie preference is also stored locally. This information is not automatically uploaded to a Stride account. Anyone with access to your browser profile or device may be able to access this local data.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">3. AI coaching</h2><p className="mt-2">When AI coaching is enabled and you send a message, the conversation and selected assessment details are sent from Stride's server to Google Gemini to generate a response. Selected details can include your goal, experience, schedule, equipment, food region, dietary pattern, foods to avoid and up to 14 recent training records. Training records may include session dates, activity descriptions, duration, perceived effort, notes and discomfort flags. Do not enter information you do not want processed by the AI provider. Review Google's applicable privacy terms before using the feature. Stride does not currently offer account-level controls for retrieving or deleting AI conversation records.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">4. Food database search</h2><p className="mt-2">When you search for a food and the integration is enabled, your search term is sent through Stride's server to USDA FoodData Central. Stride displays selected food-record and nutrient fields returned by that service. Do not enter personal or medical information into the food search field.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">5. Cookies, analytics and other services</h2><p className="mt-2">The current prototype uses local storage for its cookie-preference choice and does not intentionally deploy advertising or analytics cookies. Hosting infrastructure may process standard technical request data. External AI and food-data services are used only when their integrations are configured and the relevant feature is used.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">6. Your choices</h2><p className="mt-2">You can delete individual training records in the progress interface. You can clear Stride's locally stored assessment and cookie preferences through your browser's site-data settings. If you do not want assessment context sent to the AI provider, do not use the AI coach or remove optional details before using it. Food search terms are sent to USDA only when you submit a search. The current prototype does not provide account-based data access, export or deletion tools.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">7. Changes and contact</h2><p className="mt-2">This notice will need further updates before Stride introduces accounts, cloud storage, connected wearables, analytics or marketplace services. A named privacy contact and jurisdiction-specific disclosures must be added before commercial launch.</p></section>
          <p className="border-t border-[#e3e8df] pt-6 text-xs text-[#89948c]">This is a prototype notice, not a final privacy policy. It requires legal review for the jurisdictions in which Stride is offered.</p>
        </div>
      </article>
    </main>
  );
}
