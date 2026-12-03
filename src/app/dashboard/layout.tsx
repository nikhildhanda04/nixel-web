import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { cookies } from "next/headers";
import { GROUPS, SEARCH, TOPICS } from "@/lib/manual";
import { readSession, SESSION_COOKIE } from "@/lib/session";
import { GuideNav } from "@/components/GuideNav";
import { GuideSearch } from "@/components/GuideSearch";
import "./guide.css";

export const metadata: Metadata = {
  title: "Guide · Nikxel",
  description: "Every Nikxel feature, step by step.",
  robots: { index: false },
};

/** The signed-in guide: a top bar with who's signed in, the topics down the side, the page beside them. proxy.ts guards it. */
export default function GuideLayout({ children }: { children: ReactNode }) {
  return (
    <div className="nx-guide">
      <header className="nx-guide-bar">
        <Link href="/" className="wordmark">
          Nikxel
        </Link>
        <span className="nx-guide-label">Guide</span>
        <GuideSearch entries={SEARCH} />
        <div className="nx-guide-who">
          <Suspense fallback={null}>
            <Who />
          </Suspense>
          <form action="/dashboard/sign-out" method="post">
            <button className="btn-pill light">Sign out</button>
          </form>
        </div>
      </header>
      <div className="nx-guide-body">
        <aside className="nx-guide-side" aria-label="Guide topics">
          <GuideNav groups={GROUPS.map((g) => ({ name: g, topics: TOPICS.filter((t) => t.group === g).map((t) => ({ slug: t.slug, title: t.title })) }))} />
        </aside>
        <main className="nx-guide-main">{children}</main>
      </div>
    </div>
  );
}

async function Who() {
  const s = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  return s ? <span className="nx-muted">{s.name ?? s.email}</span> : null;
}
