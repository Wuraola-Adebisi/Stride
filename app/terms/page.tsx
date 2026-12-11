import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Terms of Use", description: "Terms for using the Stride product prototype.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <header className="shell flex h-[76px] items-center"><Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#718071]"><ArrowLeft size={14}/> Back to Stride</Link></header>
      <article className="shell max-w-[760px] pb-24 pt-10">
        <p className="eyebrow text-[#718071]">LEGAL</p><h1 className="display mt-4 text-5xl font-semibold">Terms of use</h1>
        <p className="mt-5 text-sm leading-7 text-[#77827a]">Last updated: 11 December 2026</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-[#536159]">
          <section><h2 className="text-lg font-semibold text-[#17231f]">1. Using the prototype</h2><p className="mt-2">Stride is an experimental fitness preparation product. By using this prototype, you agree to use it for personal evaluation and informational purposes, and not as a substitute for professional assessment or supervision.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">2. Not medical advice</h2><p className="mt-2">Stride does not diagnose, treat or prevent medical conditions. Example schedules, exercise descriptions and nutrition information are general educational material. They are not individual medical advice, a clinical assessment or a guarantee of safe participation. Consult an appropriately qualified healthcare professional before beginning a new exercise programme if you have a health concern, injury, relevant medical history or uncertainty about your ability to participate.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">3. Training and personal responsibility</h2><p className="mt-2">Physical activity carries inherent risks. Do not train through chest pain, faintness, unusual shortness of breath or significant pain. Stop activity and seek appropriate medical help when symptoms warrant it. High-risk endurance events, combat sports, weight cutting and competition preparation require qualified, sport-specific supervision.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">4. Prototype limitations</h2><p className="mt-2">Some screens contain illustrative sample data and example programmes. They may not reflect your personal circumstances, current fitness level or an independently validated training prescription. The AI coach and food-database lookup may be available when their third-party integrations are configured. AI output can be inaccurate, incomplete or unsuitable for your circumstances. Food database records vary by product, preparation and serving basis. Connected wearables, bookings and the professional-services marketplace are not currently available.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">5. AI and external information</h2><p className="mt-2">AI-generated responses are informational and must not be treated as verified research, a diagnosis, a personalised medical prescription or professional coaching. Check important information with qualified professionals. Food composition records are provided by an external database and may not match the exact food, brand, recipe or portion you consume.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">6. No performance guarantee</h2><p className="mt-2">Stride does not guarantee a particular result, body composition, race time, competition outcome or rate of progress. Results depend on many individual and external factors.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">7. Changes to these terms</h2><p className="mt-2">These terms may change as the product evolves. Material changes to the service will require updated terms before the relevant features are launched.</p></section>
          <p className="border-t border-[#e3e8df] pt-6 text-xs text-[#89948c]">These prototype terms are not a substitute for legal advice and must be reviewed for the jurisdictions in which Stride operates.</p>
        </div>
      </article>
    </main>
  );
}
