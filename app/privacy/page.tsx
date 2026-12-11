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
          <section><h2 className="text-lg font-semibold text-[#17231f]">1. About this prototype</h2><p className="mt-2">Stride is an early product prototype for fitness preparation, training guidance and progress tracking. Features and data handling may change as the product develops. This notice describes the current prototype, not services that have not yet launched.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">2. Information you provide</h2><p className="mt-2">The current assessment collects selections about your fitness goal, training experience, weekly availability and optional target date. These answers are held in your browser during the prototype flow and are not currently submitted to a Stride account or backend.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">3. Browser storage and cookies</h2><p className="mt-2">The prototype uses local browser storage to remember whether you accepted or rejected optional cookies. It does not currently deploy advertising or analytics cookies. Clearing browser storage may reset this choice.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">4. AI and third-party services</h2><p className="mt-2">AI coaching and external fitness-data integrations are not currently active in this prototype. Do not submit sensitive health information through this test experience. If external providers are introduced, this notice must be updated to explain what information is shared, why it is shared and the applicable provider terms.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">5. Your choices</h2><p className="mt-2">You can clear the prototype's browser storage through your browser settings. Because the current assessment does not create an account or transmit answers to a backend, there is no server-side assessment profile to retrieve or delete at this stage.</p></section>
          <section><h2 className="text-lg font-semibold text-[#17231f]">6. Changes</h2><p className="mt-2">This notice will be revised before account creation, persistent fitness profiles, AI processing, analytics or marketplace services are introduced.</p></section>
          <p className="border-t border-[#e3e8df] pt-6 text-xs text-[#89948c]">This is a prototype notice and should receive jurisdiction-specific legal review before public commercial launch.</p>
        </div>
      </article>
    </main>
  );
}
