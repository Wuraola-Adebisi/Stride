"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";

const items = [
  { href: "/app", label: "Assessment" },
  { href: "/app/plan", label: "Plan" },
  { href: "/app/sport-guide", label: "Sport guide" },
  { href: "/app/coach", label: "Coach" },
  { href: "/app/nutrition", label: "Food" },
  { href: "/app/progress", label: "Log" },
  { href: "/app/profile", label: "Profile" },
];

export function WorkspaceNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ground/90 backdrop-blur">
      <div className="shell flex flex-col gap-2 py-3 md:h-[72px] md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
        <Logo />
        <nav aria-label="Workspace" className="rail -mx-4 flex overflow-x-auto px-4 md:mx-0 md:px-0">
          <ul className="flex gap-1 rounded-full bg-surface p-1 shadow-panel">
            {items.map((item) => {
              const active = item.href === "/app" ? pathname === "/app" : pathname?.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 text-[15px] transition-colors duration-150 ${active ? "bg-brand text-white" : "text-muted hover:bg-sunken hover:text-ink"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
