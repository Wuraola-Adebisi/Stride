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
    <aside aria-label="Browser storage notice" className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-[#dfe5d9] bg-white p-5 shadow-[0_20px_70px_rgba(20,40,28,.18)] sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-xl">
        <p className="text-sm font-semibold">A note about browser storage</p>
        <p className="mt-1 text-xs leading-5 text-[#77827a]">Stride uses essential local storage to remember this notice and keep your assessment, profile and training log on this device. This prototype does not use advertising or analytics cookies. Read our <Link className="font-semibold text-[#315b45] underline underline-offset-2" href="/privacy">Privacy Notice</Link>.</p>
      </div>
      <button type="button" onClick={dismiss} className="shrink-0 rounded-full bg-[#244c3b] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#183b2c]">Got it</button>
    </aside>
  );
}
