import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

/** Shell for the privacy policy and terms: plain prose on the page's ground, one readable column. */
export function Legal({ title, updated, children }: { tag?: string; title: ReactNode; updated: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="container nx-legal">
        <article>
          <h1 className="nx-h2">{title}</h1>
          <p className="nx-muted">Last updated {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
