"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Logo } from "@/components/logo";

const links = [
  { href: "/#goals", label: "Goals" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#tools", label: "Tools" },
  { href: "/#questions", label: "Questions" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-40">
      <div className="flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] text-muted transition-colors duration-150 hover:bg-sunken hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/app" className="hidden min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-brand sm:inline-flex">
            Build my plan <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/80 px-5 text-[15px] font-medium lg:hidden"
          >
            {open ? <><X size={16} aria-hidden="true" /> Close</> : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <div id="site-menu" className="absolute inset-x-0 top-[76px] rounded-card border border-line bg-surface p-2 shadow-float lg:hidden">
          <nav aria-label="Main" className="grid">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-field px-4 text-lg">
                {link.label}
              </a>
            ))}
            <Link href="/app" className="mt-2 flex min-h-12 items-center justify-between rounded-field bg-ink px-4 text-lg text-white">
              Build my plan <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
