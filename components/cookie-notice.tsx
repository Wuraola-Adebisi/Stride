"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "stride-cookie-choice";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!window.localStorage.getItem(CONSENT_KEY));
  }, []);

  function choose(value: "accepted" | "rejected") {
    window.localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-[#dfe5d9] bg-white p-5 shadow-[0_20px_70px_rgba(20,40,28,.18)] sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-xl">
        <p className="text-sm font-semibold">A note about cookies</p>
        <p className="mt-1 text-xs leading-5 text-[#77827a]">Stride currently uses essential browser storage to remember your cookie choice. We do not use advertising or analytics cookies in this prototype. Read our <Link className="font-semibold text-[#315b45] underline underline-offset-2" href="/privacy">Privacy Notice</Link>.</p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button onClick={() => choose("rejected")} className="rounded-full border border-[#dfe5d9] px-4 py-2.5 text-xs font-semibold text-[#536159] hover:bg-[#f7f8f3]">Reject optional</button>
        <button onClick={() => choose("accepted")} className="rounded-full bg-[#244c3b] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#183b2c]">Accept</button>
      </div>
    </aside>
  );
}
