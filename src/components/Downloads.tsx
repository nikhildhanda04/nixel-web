"use client";

import { useSyncExternalStore } from "react";
import { DOWNLOAD_MAC, DOWNLOAD_WIN } from "@/lib/links";

const BUTTONS = [
  { href: DOWNLOAD_MAC, label: "Download for Mac" },
  { href: DOWNLOAD_WIN, label: "Download for Windows" },
];

// The server can't tell whose computer this is, so the HTML leads with Mac and a Windows visitor's
// page swaps the order as it hydrates. useSyncExternalStore makes that swap an update, not a mismatch.
const subscribe = () => () => {};
const onWindows = () => /windows/i.test(navigator.userAgent);

/** The two download buttons, the visitor's own computer first and dark, then what to do once it's installed. */
export function Downloads() {
  const windows = useSyncExternalStore(subscribe, onWindows, () => false);
  const buttons = windows ? [...BUTTONS].reverse() : BUTTONS;
  return (
    <div className="grid w-full gap-3">
      {buttons.map((b, i) => (
        <a key={b.href} href={b.href} className={`btn-pill big ${i === 0 ? "dark" : "light"}`}>
          {b.label}
        </a>
      ))}
      <p className="mt-2 text-[16px] font-medium leading-relaxed text-muted">
        Open Nikxel and sign in with Google. We&apos;ll let you in, and you&apos;ll get an email when you&apos;re approved.
      </p>
    </div>
  );
}
