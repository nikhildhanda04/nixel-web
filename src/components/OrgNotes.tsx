"use client";

import { useEffect, useState, type RefObject } from "react";

type Pt = [number, number];
type Spots = { owner?: Pt; admin?: Pt; member?: Pt; sheet?: Pt };

/* Handwritten notes over the Hairline figure, which keeps no words of its own (its rule 10). They sit in the
   figure's own 400 × 320 viewBox and read where things are from the drawing: the heads (its ellipses, the
   highest the CEO, the next two the managers) and the sheet in flight (a small bright path). */
const LABELS = { owner: [300, 50], admin: [326, 116], member: [314, 300] } as const;
const PHASES: [number, string[]][] = [
  [0.1, ["Meeting minutes fly to", "everyone on the project"]],
  [0.42, ["Each day's summary goes", "up to their manager"]],
  [0.66, ["Managers' summaries", "reach the CEO"]],
  [0.92, ["The CEO sees the", "whole company"]],
];

/** A hand-drawn arrow: a soft curve from a to b, bowed to one side, with an open head at b. */
function Arrow({ a, b, bow = 0.22 }: { a: Pt; b: Pt; bow?: number }) {
  const [x1, y1] = a, [x2, y2] = b, dx = x2 - x1, dy = y2 - y1;
  const cx = (x1 + x2) / 2 - dy * bow, cy = (y1 + y2) / 2 + dx * bow;
  const ang = Math.atan2(y2 - cy, x2 - cx), h = 7;
  const w1: Pt = [x2 - h * Math.cos(ang - 0.5), y2 - h * Math.sin(ang - 0.5)], w2: Pt = [x2 - h * Math.cos(ang + 0.5), y2 - h * Math.sin(ang + 0.5)];
  return <path className="nx-note-arrow" pathLength={1} d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2} M${w1} L${x2},${y2} L${w2}`} />;
}

export function OrgNotes({ stage, t, still }: { stage: RefObject<HTMLDivElement | null>; t: number; still: boolean }) {
  const [s, setS] = useState<Spots>({});

  useEffect(() => {
    let raf = 0, live = false, last = "";
    const read = () => {
      const svg = stage.current?.querySelector("svg");
      if (svg) {
        const heads = Array.from(svg.querySelectorAll("ellipse")).map((e) => [+e.getAttribute("cx")!, +e.getAttribute("cy")! - +e.getAttribute("ry")!] as Pt).sort((p, q) => p[1] - q[1]);
        const right = (ps: Pt[]) => ps.reduce((m, p) => (p[0] > m[0] ? p : m), ps[0]);
        const flying = Array.from(svg.querySelectorAll<SVGPathElement>("path.sil.hi")).map((p) => p.getBBox()).filter((b) => b.width > 0 && b.width < 40);
        const next: Spots = heads.length >= 7 ? { owner: heads[0], admin: right(heads.slice(1, 3)), member: right(heads.slice(3)) } : {};
        if (flying.length) next.sheet = [flying[0].x + flying[0].width / 2, flying[0].y];
        const key = JSON.stringify(next, (_, v) => (typeof v === "number" ? Math.round(v) : v));
        if (key !== last) { last = key; setS((prev) => ({ ...next, sheet: next.sheet ?? prev.sheet })); }
      }
      if (live) raf = requestAnimationFrame(read);
    };
    // Read every frame only while the figure is on screen; once otherwise, for the still page.
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting && !still; if (live) raf = requestAnimationFrame(read); else read(); });
    if (stage.current) io.observe(stage.current);
    const first = setTimeout(read, 400);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(first); };
  }, [stage, still]);

  const phase = PHASES.filter(([at]) => t >= at).pop();
  const lead: Pt = [70, 62];   // under the note, so the arrow swings down and round, clear of the owner
  return (
    <svg className="nx-notes" viewBox="0 0 400 320" aria-hidden>
      {s.owner && (
        <g>
          <text x={LABELS.owner[0]} y={LABELS.owner[1]}>CEO</text>
          <Arrow a={[LABELS.owner[0] - 6, LABELS.owner[1] - 4]} b={[s.owner[0] + 7, s.owner[1] - 2]} bow={0.25} />
        </g>
      )}
      {s.admin && (
        <g>
          <text x={LABELS.admin[0]} y={LABELS.admin[1]}>HR & PMs</text>
          <Arrow a={[LABELS.admin[0] - 6, LABELS.admin[1] - 4]} b={[s.admin[0] + 8, s.admin[1] + 2]} bow={-0.2} />
        </g>
      )}
      {s.member && (
        <g>
          <text x={LABELS.member[0]} y={LABELS.member[1]}>Employees</text>
          <Arrow a={[LABELS.member[0] + 10, LABELS.member[1] - 16]} b={[s.member[0] + 4, s.member[1] + 34]} bow={0.18} />
        </g>
      )}
      {phase && (
        <g key={phase[1][0]} className="nx-note-phase">
          <text x={8} y={38}>
            {phase[1].map((line, i) => (
              <tspan key={line} x={8} dy={i ? 19 : 0}>{line}</tspan>
            ))}
          </text>
          {s.sheet && <Arrow a={lead} b={[s.sheet[0] - 8, s.sheet[1] + 2]} bow={0.22} />}
        </g>
      )}
    </svg>
  );
}
