import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

/** Shell for the privacy policy and terms: one long white card of plain prose. */
export function Legal({ tag, title, updated, children }: { tag: string; title: ReactNode; updated: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="wrap pb-24 pt-32">
        <article className="sticker mx-auto max-w-[820px] px-6 py-10 md:px-12 md:py-14 [&_a]:font-semibold [&_a]:text-pink-deep [&_a]:underline [&_b]:text-ink [&_h2]:mt-10 [&_h2]:text-[22px] [&_h2]:font-extrabold [&_h2]:tracking-[-0.01em] [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:text-[17px] [&_h3]:font-extrabold [&_h3]:text-ink [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 text-[16px] font-medium leading-relaxed text-muted">
          <p className="tag !mt-0">{tag}</p>
          <h1 className="display text-[clamp(34px,5vw,52px)]">{title}</h1>
          <p>Last updated {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
