"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Lenis on the whole page; in-page links glide too. Off under reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The demo iframes scroll themselves; Lenis leaves wheel events over them alone.
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -88 }, prevent: (n) => n.tagName === "IFRAME" });
    // HowItWorks snaps to its steps through this instance, so the glide matches the page's.
    (window as Window & { lenis?: Lenis }).lenis = lenis;
    return () => lenis.destroy();
  }, []);
  return null;
}
