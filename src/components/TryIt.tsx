"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Rise } from "./Rise";

// Things to ask on day one, each something Nikxel really does (the guide has every step). `where` is where to ask it.
const PROMPTS: { group: string; ask: string; where: string }[] = [
  { group: "Company memory", ask: "What did we decide in last week’s meetings?", where: "Chat" },
  { group: "Company memory", ask: "What did I promise people this week?", where: "Chat" },
  { group: "Projects", ask: "Catch me up on this project since Monday", where: "Chat" },
  { group: "Knowledge transfer", ask: "What should a new joiner know about this project?", where: "Chat" },
  { group: "People", ask: "Who’s waiting on a reply from me?", where: "Chat" },
  { group: "People", ask: "What’s still open between me and my manager?", where: "Chat" },
  { group: "Mail", ask: "Anything urgent in my inbox?", where: "Chat" },
  { group: "Mail", ask: "Draft a reply to the last client email", where: "Chat" },
  { group: "ERP", ask: "Make tasks from today’s call", where: "Chat" },
  { group: "ERP", ask: "Move my finished tasks to Testing", where: "Chat" },
  { group: "Automations", ask: "After every client call, draft the follow-up email", where: "Automations" },
  { group: "Automations", ask: "Remind me tomorrow morning to follow up", where: "Chat" },
  { group: "Your week", ask: "What did I actually get done this week?", where: "Chat" },
  { group: "Your files", ask: "Summarize this contract and list the deadlines", where: "Chat, with the PDF attached" },
];

/**
 * Questions to try after installing, as a rail that the page's scroll slides sideways while the
 * section holds still. Without script, or under reduced motion, it is a rail you swipe.
 */
export function TryIt() {
  const ref = useRef<HTMLElement>(null), rail = useRef<HTMLDivElement>(null), track = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -run], { clamp: true });

  // How far the track slides: its width past the rail's.
  useEffect(() => {
    const measure = () => setRun(Math.max(0, track.current!.scrollWidth - rail.current!.clientWidth));
    const ro = new ResizeObserver(measure);
    ro.observe(rail.current!);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={ref} id="try" className={reduce ? "nx-try" : "nx-try pinned"} aria-labelledby="try-title">
      <div className="nx-try-pin">
        <div className="container">
          <Rise>
            <h2 id="try-title" className="nx-h2">Ask it on day one</h2>
          </Rise>
          <Rise order={1}>
            <p className="nx-try-lead">Install Nikxel, connect your tools, then try these.</p>
          </Rise>
          <div ref={rail} className="nx-try-rail">
            <motion.ul ref={track} className="nx-try-track" style={reduce ? undefined : { x }}>
              {PROMPTS.map((p) => (
                <li key={p.ask} className="nx-try-card">
                  <small>{p.group}</small>
                  <q>{p.ask}</q>
                  <span className="nx-try-foot">In {p.where}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
