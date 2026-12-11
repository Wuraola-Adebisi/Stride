import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="18" fill="rgb(var(--color-brand))" />
      <rect x="14" y="36" width="9" height="14" rx="4.5" fill="rgb(var(--color-signal))" />
      <rect x="27.5" y="25" width="9" height="25" rx="4.5" fill="rgb(var(--color-signal))" />
      <rect x="41" y="14" width="9" height="36" rx="4.5" fill="rgb(var(--color-signal))" />
    </svg>
  );
}

export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  return (
    <Link href="/" className={`inline-flex min-h-11 items-center gap-2.5 ${tone === "light" ? "text-white" : "text-ink"}`} aria-label="Stride home">
      <LogoMark />
      <span className="text-[22px] font-medium tracking-[-0.04em]">Stride</span>
    </Link>
  );
}
