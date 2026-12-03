"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The guide's topic list, the open one marked. */
export function GuideNav({ groups }: { groups: { name: string; topics: { slug: string; title: string }[] }[] }) {
  const path = usePathname();
  return (
    <nav className="nx-guide-nav">
      <Link href="/dashboard" aria-current={path === "/dashboard" ? "page" : undefined}>
        Overview
      </Link>
      {groups.map((g) => (
        <div key={g.name}>
          <h2>{g.name}</h2>
          <ul>
            {g.topics.map((t) => (
              <li key={t.slug}>
                <Link href={`/dashboard/${t.slug}`} aria-current={path === `/dashboard/${t.slug}` ? "page" : undefined}>
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
