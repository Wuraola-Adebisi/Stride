"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NOTICE_KEY = "stride-storage-notice";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!window.localStorage.getItem(NOTICE_KEY));
  }, []);

  function dismiss() {
    window.localStorage.setItem(NOTICE_KEY, "dismissed");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside aria-label="Browser storage notice" className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-4 rounded-card border border-line bg-surface p-5 shadow-panel sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-xl">
        <p className="text-sm font-medium">A note about browser storage</p>
        <p className="mt-1 text-sm leading-5 text-muted">Stride uses essential local storage to remember this notice and keep your assessment, profile and training log on this device. This prototype does not use advertising or analytics cookies. Read our <Link className="font-medium text-brand underline underline-offset-2" href="/privacy">Privacy Notice</Link>.</p>
      </div>
      <button type="button" onClick={dismiss} className="min-h-11 shrink-0 rounded-full bg-brand px-6 text-sm font-medium text-white hover:bg-brand-deep">Got it</button>
    </aside>
  );
}
