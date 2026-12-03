import Link from "next/link";
import { GROUPS, TOPICS } from "@/lib/manual";
import { Sprite } from "@/components/Sprite";

/** The guide's front page: the first three things to do, then every topic by group. */
export default function GuideHome() {
  const first = TOPICS.find((t) => t.slug === "getting-started")!;
  return (
    <>
      <div className="nx-guide-hero">
        <div>
          <h1 className="nx-h2">Everything Nikxel does</h1>
          <p className="nx-guide-lead">Short steps and the real screens. Start at the top.</p>
        </div>
        <Sprite mood="petted" size={128} />
      </div>

      <section className="nx-quick" aria-labelledby="quick-title">
        <h2 id="quick-title" className="nx-h3">Your first ten minutes</h2>
        <ol>
          {first.steps.slice(0, 4).map((s) => (
            <li key={s.shot}>
              <b>{s.title}</b>
              <span>{s.line}</span>
            </li>
          ))}
        </ol>
        <Link href="/dashboard/getting-started" className="btn-pill dark">
          Open the full setup
        </Link>
      </section>

      {GROUPS.map((g) => (
        <section key={g} className="nx-topics" aria-label={g}>
          <h2 className="nx-guide-group">{g}</h2>
          <div className="nx-topic-grid">
            {TOPICS.filter((t) => t.group === g).map((t) => (
              <Link key={t.slug} href={`/dashboard/${t.slug}`} className="nx-topic">
                <b>{t.title}</b>
                <span>{t.line}</span>
                <small>{t.steps.length} steps</small>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
