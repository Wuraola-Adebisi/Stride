import Link from "next/link";
import { Logo } from "@/components/logo";

const groups = [
  { title: "Get started", links: [["/app", "Assessment"], ["/app/plan", "Weekly structure"], ["/app/sport-guide", "Sport guide"]] },
  { title: "Workspace", links: [["/app/coach", "Stride Coach"], ["/app/nutrition", "Food library"], ["/app/progress", "Training log"], ["/app/profile", "Athlete profile"]] },
  { title: "Legal", links: [["/privacy", "Privacy notice"], ["/terms", "Terms of use"]] },
];

export function SiteFooter() {
  return (
    <footer className="shell pb-4">
      <div className="on-dark rounded-panel bg-night px-6 py-12 text-white sm:px-10 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-[15px] leading-7 text-white/70">Training structure for your next race, fight, lift or season, built from where you are today.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm text-white/60">{group.title}</h2>
                <ul className="mt-3 grid">
                  {group.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-11 items-center text-[15px] text-white/90 transition-colors duration-150 hover:text-signal">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><p>© {new Date().getFullYear()} Stride Lab</p><a href="mailto:contact@usestridelab.com" className="transition-colors hover:text-signal">contact@usestridelab.com</a></div>
          <p>Fitness education, not medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
