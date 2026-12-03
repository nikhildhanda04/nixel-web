"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { OrgNotes } from "./OrgNotes";

/* The Hairline engine (public/hairline/kernel.js, @lucasmarkes/hairline, MIT, unchanged) and the figure made
   with its hairline-create skill (public/hairline/orgflow.js). The page hosts the figure the way the skill's
   bench does: it defines window.hairline, the figure calls it, and it's mounted into the stage. The figure's
   number is time through a working day; here the page's scroll sets it. */
type Figure = { name: string; means: string; mount: (h: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string } }, v: number) => { set: (v: number) => void; destroy: () => void } };
type HLApi = { inject: (d: Document) => void; mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement };
type Win = Window & { HL?: HLApi; hairline?: (f: Figure) => void };

// The three moments of the day, at the figure's own times (orgflow.js: PHASES).
const STEPS: [number, string, string][] = [
  [0.1, "Meeting minutes go to the project", "From the person who recorded the call to everyone on it."],
  [0.42, "Day summaries go up a level", "Each employee's day reaches their manager or HR, minus anything they crossed out."],
  [0.66, "The CEO sees the whole company", "Every level's work, without a status meeting."],
];

function load(src: string, module: boolean) {
  return new Promise<HTMLScriptElement>((ok, fail) => {
    const s = document.createElement("script");
    s.src = src;
    if (module) s.type = "module";
    s.onload = () => ok(s);
    s.onerror = fail;
    document.body.appendChild(s);
  });
}

/** How data travels through an organization, drawn with Hairline and played by the scroll. */
export function OrgFlow() {
  const section = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState("rest");
  const [t, setT] = useState(1);
  // Reduced motion, read live: the notes rest on the finished day instead of following the scroll.
  const still = useSyncExternalStore(
    (cb) => { const m = matchMedia("(prefers-reduced-motion: reduce)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  useEffect(() => {
    const el = stage.current!, sec = section.current!, w = window as Win;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let handle: ReturnType<Figure["mount"]> | null = null, gone = false;
    const scripts: HTMLScriptElement[] = [];

    // Scroll to time: 0 as the section pins, 1 as it lets go. Under reduced motion the day is already over.
    const progress = () => {
      const r = sec.getBoundingClientRect(), run = sec.offsetHeight - innerHeight;
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
    };
    const onScroll = () => { const p = still ? 1 : progress(); setT(p); handle?.set(p); };

    w.hairline = (figure) => {
      if (gone || handle) return;
      w.HL!.inject(document);
      el.setAttribute("data-hairline", figure.name);
      const svg = w.HL!.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, el);
      let text = "rest";
      const readout = { get textContent() { return text; }, set textContent(v: string) { text = v; setRead(v); } };
      handle = figure.mount({ stage: el, svg, read: readout }, still ? 1 : progress());
      onScroll();
    };
    if (!still) { sec.classList.add("live"); addEventListener("scroll", onScroll, { passive: true }); }

    (w.HL ? Promise.resolve(null) : load("/hairline/kernel.js", false))
      .then((k) => { if (k) scripts.push(k); return load("/hairline/orgflow.js", true); })
      .then((f) => scripts.push(f))
      .catch(() => {});

    return () => {
      gone = true;
      removeEventListener("scroll", onScroll);
      handle?.destroy();
      el.replaceChildren();
      scripts.forEach((s) => s.remove());
      delete w.hairline;
    };
  }, []);

  return (
    <section ref={section} id="organization" className="nx-org" aria-labelledby="org-title">
      <div className="nx-org-pin">
        <div className="container nx-org-grid">
          <div className="nx-org-copy">
            <h2 id="org-title" className="nx-h2">How your organization shares</h2>
            <p className="nx-org-lead">CEO, managers and HR, employees. Work moves up only when someone sends it.</p>
            <ol className="nx-org-steps">
              {STEPS.map(([at, title, line]) => (
                <li key={title} className={t >= at ? "on" : undefined}>
                  <b>{title}</b>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="nx-org-figure">
            <div ref={stage} className="nx-org-stage" role="img" aria-label="An organization as a pyramid of people, a CEO, two managers and four employees: meeting minutes fly to the project, then day summaries rise level by level to the CEO." />
            <OrgNotes stage={stage} t={t} still={still} />
            <span className="nx-org-read" aria-live="polite">{read}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
