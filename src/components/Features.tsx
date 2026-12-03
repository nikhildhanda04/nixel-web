"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type ReactNode } from "react";
import { useLoop } from "./Demos";
import { Frame, MeetingDesk } from "./Showcase";
import { Sprite, type Mood } from "./Sprite";
import { Rise } from "./Rise";

/**
 * The feature rows, alternating sides: each pairs one of Nikxel's poses with a working piece
 * of the product (the real app and dashboard builds in public/demo, or a live fragment).
 */
export function Features() {
  return (
    <section id="platform" className="nx-features" aria-labelledby="platform-title">
      <div className="container">
        <Rise>
          <h2 id="platform-title" className="nx-h2 nx-features-title">
            One assistant for the whole company
          </h2>
        </Rise>
        <Row
          title="Context across every project"
          body="Ask anything. It answers from every meeting, chat, mail and task."
          facts={["Gmail, WhatsApp, your ERP and your files", "Drafts, never sends on its own"]}
          mood="thinking"
          visual={<MeetingDesk />}
        />
        <Row
          id="workflows"
          flip
          title="Workflows across Google, WhatsApp and your ERP"
          body="One client message becomes the task, the reply and the invite."
          facts={["Each one waits for your yes", "Odoo and other ERPs"]}
          mood="typing"
          visual={<WorkflowDemo />}
        />
        <Row
          id="teams"
          title="Manage your people and projects"
          body="Who works on what, by person and by project."
          facts={["Org chart, roles and invites", "Several organizations, switched like Slack"]}
          mood="momReady"
          visual={
            <div className="nx-shot">
              <Frame src="/demo/admin/index.html" title="The Nikxel team dashboard, with sample data" />
            </div>
          }
        />
        <Row
          id="leaders"
          flip
          title="Knowledge transfer that writes itself"
          body="When someone moves on, their context stays."
          facts={["Shared minutes stay with the project", "Their days show how the work got done"]}
          mood="alert"
          visual={<DayDemo />}
        />
        <Row
          id="learns"
          flip
          title="It learns you, then does it for you"
          body="It notices what you repeat and offers to automate it."
          facts={["Automations in plain words", "Nothing changes without your yes"]}
          mood="petted"
          visual={<AutoDemo />}
        />
        <Row
          title="One window for the whole company’s work"
          body="Library, tasks, people and automations, in one place."
          facts={["On macOS and Windows", "Your files stay on your computer"]}
          mood="idle"
          visual={
            <div className="nx-shot">
              <Frame src="/demo/app/index.html" title="The Nikxel app, with sample data" />
            </div>
          }
        />
      </div>
    </section>
  );
}

function Row({ id, title, body, facts, mood, visual, flip }: { id?: string; title: string; body: string; facts: string[]; mood: Mood; visual: ReactNode; flip?: boolean }) {
  return (
    <div id={id} className={`nx-row ${flip ? "flip" : ""}`}>
      <div className="nx-row-copy">
        <Rise order={0}>
          <div className="nx-row-pose">
            <Sprite mood={mood} size={64} />
          </div>
        </Rise>
        <Rise order={1}>
          <h3 className="nx-h3">{title}</h3>
        </Rise>
        <Rise order={2}>
          <p className="nx-row-body">{body}</p>
        </Rise>
        <Rise order={3}>
          <ul className="nx-facts">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Rise>
      </div>
      <Rise order={2} className="nx-row-visual">
        {visual}
      </Rise>
    </div>
  );
}

/* ---------- one WhatsApp message, three tools ---------- */

const FLOW: { icon: string; app: string; title: string; line: string }[] = [
  { icon: "whatsapp", app: "WhatsApp", title: "Ali, Acme", line: "Can we move the review to Friday 4pm? And send the revised quote." },
  { icon: "odoo", app: "ERP task", title: "Send Acme the revised quote", line: "For you, due Friday, in Acme Renewal" },
  { icon: "gmail", app: "Gmail draft", title: "Re: revised quote", line: "Hi Ali, the revised quote is attached…" },
  { icon: "google-calendar", app: "Calendar", title: "Review with Acme", line: "Friday, 4:00 pm, with a Meet link" },
];

function WorkflowDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(FLOW.length);
  useLoop(ref, async (w) => {
    setShown(1);
    await w(1400);
    for (let n = 2; n <= FLOW.length; n++) {
      setShown(n);
      await w(1100);
    }
    await w(2600);
  });
  return (
    <div ref={ref} className="nx-flow" data-ui>
      {FLOW.map((f, i) => (
        <div key={f.app} className={`nx-flow-card ${i < shown ? "on" : ""} ${i === 0 ? "src" : ""}`}>
          <img src={`/icons/${f.icon}.svg`} alt="" width={22} height={22} className={f.icon === "odoo" ? "wide" : undefined} />
          <div>
            <small>{f.app}</small>
            <b>{f.title}</b>
            <p>{f.line}</p>
          </div>
          {i > 0 && <span className="nx-wait">Waiting for your yes</span>}
        </div>
      ))}
    </div>
  );
}

/* ---------- a day summary, one private line crossed out, then sent ---------- */

const DAY = [
  "Shipped the pricing page copy, merged to main",
  "Acme renewal call: minutes in Acme Renewal",
  "Dentist at 4",
  "Waiting on legal sign-off from Dev",
  "Tomorrow: venue shortlist for the March offsite",
];

function DayDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [struck, setStruck] = useState(true);
  const [sent, setSent] = useState(true);
  useLoop(ref, async (w) => {
    setStruck(false);
    setSent(false);
    await w(1500);
    setStruck(true);
    await w(1300);
    setSent(true);
    await w(2800);
  });
  return (
    <div ref={ref} className="nx-card nx-day" data-ui>
      <div className="nx-card-head">
        <b>Priya Shah, Tuesday 2 December</b>
        <span className="nx-muted">Day summary</span>
      </div>
      <ul>
        {DAY.map((d, i) => (
          <li key={d} className={i === 2 && struck ? "struck" : undefined}>
            {d}
            {i === 2 && struck && <span className="nx-tag">Kept private</span>}
          </li>
        ))}
      </ul>
      <div className="nx-day-foot">
        <span className={`nx-send ${sent ? "done" : ""}`}>{sent ? "Sent to Design team" : "Send to team"}</span>
      </div>
    </div>
  );
}

/* ---------- it notices a habit, asks, and the automation joins the list ---------- */

const AUTOS: [string, string, boolean][] = [
  ["After every client call", "Draft the follow-up email with the next steps", true],
  ["Mondays at 9:00", "Plan the week from open tasks", true],
  ["After every standup", "Make ERP tasks for each action item", false],
];

function AutoDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(2);
  useLoop(ref, async (w) => {
    setStep(0);
    await w(1600);
    setStep(1);
    await w(1200);
    setStep(2);
    await w(3200);
  });
  return (
    <div ref={ref} className="nx-flow nx-auto" data-ui>
      <div className={`nx-card nx-notice ${step === 2 ? "done" : ""}`}>
        <small>Nikxel noticed</small>
        <b>You send Acme a recap after every call.</b>
        <p>Want me to draft it for you each time?</p>
        <span className="nx-ask-btns">
          <span className={`nx-send ${step >= 1 ? "done" : ""}`}>Yes, do it</span>
          <span className="nx-pill-ui">No thanks</span>
        </span>
      </div>
      {[["After every Acme call", "Draft the recap with the decisions and next steps", true] as [string, string, boolean], ...AUTOS].map(([when, what, on], i) => (
        <div key={when} className={`nx-flow-card ${i > 0 || step === 2 ? "on" : ""}`}>
          <span className={`nx-toggle ${on ? "on" : ""}`} aria-hidden />
          <div>
            <small>{when}</small>
            <b>{what}</b>
          </div>
          {i === 0 && <span className="nx-wait">New</span>}
        </div>
      ))}
    </div>
  );
}
