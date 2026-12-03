"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type Lenis from "lenis";
import { Sprite, type Mood } from "./Sprite";

const STEPS: { tag: string; title: string; line: string; mood: Mood }[] = [
  { tag: "Capture", title: "Everything you work on, captured locally.", line: "Calls, WhatsApp, Gmail, your ERP and your code, on your laptop.", mood: "recording" },
  { tag: "Learn", title: "It learns how your team works.", line: "Your people, projects and the way you write. It asks before it changes anything.", mood: "thinking" },
  { tag: "Act", title: "Then it does the work.", line: "Shares to the right project and runs your automations.", mood: "momReady" },
];

/**
 * How it works, pinned: the section holds still for three screens of scroll, opens one step at a
 * time and glides to the nearest step when the scroll comes to rest. Each step's picture brings its
 * own pieces flying in around it. Without script, or under reduced motion, it is a plain list.
 */
export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length))));
  // The pieces drift a little against the scroll, so the stage feels deep.
  const drift = useTransform(scrollYProgress, [0, 1], [40, -40]);

  useEffect(() => {
    if (reduce) return;
    // Pinned only once the script runs; without it the steps and scenes are a plain stacked list.
    document.documentElement.classList.add("js");
    // When the scroll rests inside the pinned stretch, glide to the middle of the nearest step.
    let timer = 0;
    const settle = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), run = el.offsetHeight - innerHeight;
      if (run <= 0) return;
      const p = -r.top / run;
      if (p <= 0.02 || p >= 0.98) return; // at the edges, let the visitor leave
      const i = Math.min(STEPS.length - 1, Math.max(0, Math.round(p * STEPS.length - 0.5)));
      const y = scrollY + r.top + ((i + 0.5) / STEPS.length) * run;
      if (Math.abs(y - scrollY) < 6) return;
      const lenis = (window as Window & { lenis?: Lenis }).lenis;
      if (lenis) lenis.scrollTo(y, { duration: 0.9 });
      else scrollTo({ top: y, behavior: "smooth" });
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = window.setTimeout(settle, 180);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, [reduce]);

  return (
    <section ref={ref} id="how" className="nx-how on-night" aria-labelledby="how-title">
      <div className="nx-how-pin">
        <div className="nx-clouds a" aria-hidden />
        <div className="nx-clouds b" aria-hidden />
        <div className="container nx-how-grid">
          <div>
            <h2 id="how-title" className="nx-h2">From your day to company memory</h2>
            <ol className="nx-steps">
              {STEPS.map((s, i) => (
                <li key={s.tag} className={reduce || i === active ? "on" : undefined}>
                  <Bar progress={scrollYProgress} i={i} />
                  <span className="nx-chip">
                    {String(i + 1).padStart(2, "0")} {s.tag}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="nx-how-stage" aria-hidden>
            {STEPS.map((s, i) => {
              const on = reduce ? i === 0 : i === active;
              return (
                <div key={s.tag} className={`nx-how-scene ${on ? "on" : ""}`}>
                  {i === 0 && <CallCard />}
                  {i === 1 && <LearnCard live={on} />}
                  {i === 2 && <ShareCard />}
                  <motion.div className="nx-fly-layer" style={reduce ? undefined : { y: drift }}>
                    {FLYERS[i]}
                  </motion.div>
                  <div className="nx-how-pose">
                    <Sprite mood={s.mood} size={128} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Each step's line fills as its third of the scroll passes. */
function Bar({ progress, i }: { progress: MotionValue<number>; i: number }) {
  const fill = useTransform(progress, [i / STEPS.length, (i + 1) / STEPS.length], [0, 1]);
  return (
    <span className="nx-step-bar" aria-hidden>
      <motion.span style={{ scaleY: fill }} />
    </span>
  );
}

/**
 * A piece that flies in when its scene opens: placed at (x, y) as a share of the stage (it may sit
 * outside it), arriving from (fx, fy) px away, after d ms. "opt" pieces stay home on small screens.
 */
function Fly({ x, y, fx, fy, d, opt, children }: { x: number; y: number; fx: number; fy: number; d: number; opt?: boolean; children: ReactNode }) {
  const style = { left: `${x}%`, top: `${y}%`, "--fx": `${fx}px`, "--fy": `${fy}px`, "--d": `${d}ms` } as CSSProperties;
  return (
    <span className={`nx-fly ${opt ? "opt" : ""}`} style={style}>
      <span className="nx-fly-in">{children}</span>
    </span>
  );
}

function App({ icon, name }: { icon: string; name: string }) {
  return (
    <span className="nx-flychip">
      <img src={`/icons/${icon}.svg`} alt="" width={18} height={18} className={icon === "odoo" ? "wide" : undefined} />
      {name}
    </span>
  );
}

function Wave() {
  return (
    <span className="nx-flychip">
      <span className="nx-bars">
        {[0, 1, 2, 3, 4, 5, 6].map((b) => (
          <i key={b} style={{ animationDelay: `${b * 90}ms` }} />
        ))}
      </span>
      Transcribing on device
    </span>
  );
}

function Face({ l, h }: { l: string; h: number }) {
  return (
    <span className="nx-flyface" style={{ ["--h" as string]: h }}>
      {l}
    </span>
  );
}

const FLYERS: ReactNode[] = [
  <>
    <Fly x={-6} y={-6} fx={-80} fy={-40} d={80}>
      <App icon="zoom" name="Zoom" />
    </Fly>
    <Fly x={74} y={-12} fx={80} fy={-50} d={160}>
      <App icon="google-meet" name="Google Meet" />
    </Fly>
    <Fly x={-14} y={70} fx={-90} fy={30} d={240} opt>
      <App icon="whatsapp" name="WhatsApp" />
    </Fly>
    <Fly x={84} y={58} fx={90} fy={0} d={320} opt>
      <App icon="odoo" name="ERP tasks" />
    </Fly>
    <Fly x={18} y={94} fx={0} fy={60} d={400}>
      <Wave />
    </Fly>
    <Fly x={58} y={102} fx={60} fy={60} d={480} opt>
      <span className="nx-flychip toast">Call detected. Recording.</span>
    </Fly>
  </>,
  <>
    <Fly x={-12} y={-8} fx={-80} fy={-40} d={300}>
      <span className="nx-flychip">
        <span className="nx-tag">Person</span>Ali Raza, Acme
      </span>
    </Fly>
    <Fly x={66} y={-14} fx={80} fy={-40} d={420}>
      <span className="nx-flychip">
        <span className="nx-tag act">Project</span>Pricing
      </span>
    </Fly>
    <Fly x={92} y={40} fx={90} fy={0} d={540} opt>
      <span className="nx-flychip">
        <span className="nx-tag act">Habit</span>Follows up after calls
      </span>
    </Fly>
    <Fly x={-16} y={84} fx={-90} fy={40} d={660} opt>
      <App icon="claude" name="Your own AI, your account" />
    </Fly>
    <Fly x={46} y={100} fx={40} fy={60} d={780}>
      <App icon="gmail" name="Writes like you" />
    </Fly>
  </>,
  <>
    <Fly x={2} y={4} fx={-60} fy={-60} d={80}>
      <Face l="P" h={18} />
    </Fly>
    <Fly x={86} y={10} fx={70} fy={-60} d={160}>
      <Face l="M" h={160} />
    </Fly>
    <Fly x={-4} y={76} fx={-70} fy={40} d={240} opt>
      <Face l="D" h={28} />
    </Fly>
    <Fly x={-14} y={-14} fx={-90} fy={-30} d={320} opt>
      <span className="nx-flychip toast ok">Automation ran: follow-up drafted</span>
    </Fly>
    <Fly x={68} y={-16} fx={90} fy={-30} d={400}>
      <span className="nx-flychip toast ok">Sent to 4 people</span>
    </Fly>
    <Fly x={40} y={100} fx={0} fy={60} d={520}>
      <span className="nx-flychip">
        <Face l="P" h={18} />
        Priya opened the minutes
      </span>
    </Fly>
  </>,
];

function CallCard() {
  return (
    <div className="nx-card" data-ui>
      <div className="nx-card-head">
        <b>Design sync</b>
        <span className="nx-rec">Recording 24:18</span>
      </div>
      <div className="nx-faces">
        {(
          [
            ["P", "Priya Shah", 18],
            ["M", "Mei Tan", 160],
            ["D", "Dev Patel", 28],
            ["Y", "You", 210],
          ] as const
        ).map(([i, n, h]) => (
          <div key={n} className="nx-face">
            <span style={{ ["--h" as string]: h }}>{i}</span>
            <small>{n}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

/** What Nikxel picked up this week, and the one thing it asks before acting on it. */
function LearnCard({ live }: { live: boolean }) {
  const lines: [string, string][] = [
    ["Person", "Ali Raza is Acme’s buyer."],
    ["Project", "Priya leads Pricing."],
    ["You", "You sign off with “Cheers, Sam”."],
    ["Habit", "You follow up after every Acme call."],
  ];
  return (
    <div className={`nx-card nx-minutes ${live ? "live" : ""}`} data-ui>
      <div className="nx-card-head">
        <b>Learned this week</b>
      </div>
      <ul>
        {lines.map(([k, v], i) => (
          <li key={v} style={{ ["--i" as string]: i }}>
            <span className={`nx-tag ${k === "Habit" ? "act" : ""}`}>{k}</span>
            {v}
          </li>
        ))}
        <li className="nx-ask" style={{ ["--i" as string]: 4 }}>
          Draft that follow-up for you every time?
          <span className="nx-ask-btns"><span className="nx-send">Yes</span><span className="nx-pill-ui">Not now</span></span>
        </li>
      </ul>
    </div>
  );
}

function ShareCard() {
  return (
    <div className="nx-card" data-ui>
      <div className="nx-card-head">
        <b>Share these minutes?</b>
      </div>
      <p className="nx-share-to">
        Project <span className="nx-pill-ui">Acme Renewal</span>
      </p>
      <p className="nx-muted nx-share-note">The client summary stays on your computer.</p>
      <span className="nx-send done">Sent</span>
    </div>
  );
}
