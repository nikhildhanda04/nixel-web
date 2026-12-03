import Link from "next/link";
import { Sprite } from "./Sprite";
import { Rise } from "./Rise";
import { DEMO } from "@/lib/links";

/** Security, on the night ground: the three promises the privacy policy makes. */
export function Security() {
  const FACTS: [string, string][] = [
    ["Audio stays on the laptop.", "Transcribed there, then deleted."],
    ["Your AI, your account.", "Claude Code, Codex, OpenCode or Antigravity."],
    ["Shared by choice.", "Nothing reaches the team until you click Send."],
  ];
  return (
    <section id="security" className="nx-security on-night" aria-labelledby="security-title">
      <div className="nx-clouds c" aria-hidden />
      <div className="container">
        <div className="nx-security-head">
          <Rise>
            <h2 id="security-title" className="nx-h2">
              Local first. Shared by choice.
            </h2>
          </Rise>
          <Rise order={1} className="nx-security-pose">
            <Sprite mood="recording" size={128} />
          </Rise>
        </div>
        <ul className="nx-security-facts">
          {FACTS.map(([t, b], i) => (
            <Rise as="li" key={t} order={i + 1}>
              <b>{t}</b>
              <p>{b}</p>
            </Rise>
          ))}
        </ul>
        <Rise order={4}>
          <Link href="/privacy" className="nx-link">
            Read the privacy policy
          </Link>
        </Rise>
      </div>
    </section>
  );
}

/** The close: the ask, once more, with Nikxel cheering. */
export function Close() {
  return (
    <section className="nx-close" aria-labelledby="close-title">
      <div className="container nx-close-inner">
        <Rise>
          <div className="nx-close-pose">
            <Sprite mood="done" size={128} />
          </div>
        </Rise>
        <Rise order={1}>
          <h2 id="close-title" className="nx-h2">
            Become an AI-first company.
          </h2>
        </Rise>
        <Rise order={2}>
          <p className="nx-close-lead">On macOS and Windows. We set it up with you.</p>
        </Rise>
        <Rise order={3} className="nx-hero-actions">
          <a href={DEMO} className="btn-pill dark big">
            Book a demo
          </a>
          <Link href="/sign-in" className="btn-pill light big">
            Sign up
          </Link>
        </Rise>
      </div>
    </section>
  );
}
