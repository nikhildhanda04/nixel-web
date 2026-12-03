import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stepId, TOPICS, topic } from "@/lib/manual";
import { Shot } from "@/components/Shot";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dashboard/[slug]">): Promise<Metadata> {
  const t = topic((await params).slug);
  return { title: t ? `${t.title} · Nikxel guide` : "Nikxel guide" };
}

/** One topic: its line, then each step (what it gets you, exactly what to do, a tip) beside its screenshot, then the next topic. */
export default async function TopicPage({ params }: PageProps<"/dashboard/[slug]">) {
  const t = topic((await params).slug);
  if (!t) notFound();
  const i = TOPICS.indexOf(t), next = TOPICS[i + 1];
  return (
    <article className="nx-topic-page">
      <h1 className="nx-h2">{t.title}</h1>
      <p className="nx-guide-lead">{t.line}</p>
      <ol className="nx-steps-guide">
        {t.steps.map((s) => (
          <li key={s.shot} id={stepId(s.title)}>
            <div className="nx-step-copy">
              <h2>{s.title}</h2>
              <p>{s.line}</p>
              <ol className="nx-how-to">
                {s.how.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
              {s.tip && <p className="nx-tip">{s.tip}</p>}
            </div>
            <Shot name={s.shot} capture={s.capture} alt={`${t.title}: ${s.title}`} />
          </li>
        ))}
      </ol>
      {next && (
        <Link href={`/dashboard/${next.slug}`} className="nx-next">
          <small>Next</small>
          <b>{next.title}</b>
        </Link>
      )}
    </article>
  );
}
