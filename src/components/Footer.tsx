import Link from "next/link";
import { DEMO } from "@/lib/links";
import { DitherWave } from "./DitherWave";

const COLS: { title: string; links: [string, string][] }[] = [
  { title: "Product", links: [["/#how", "How it works"], ["/#platform", "Platform"], ["/#organization", "Organization"], ["/#try", "Try it"], ["/#security", "Security"]] },
  { title: "Company", links: [[DEMO, "Book a demo"], ["/signup", "Download"], ["/sign-in", "Sign in"], ["mailto:hi@nikxel.ai", "hi@nikxel.ai"]] },
  { title: "Legal", links: [["/privacy", "Privacy Policy"], ["/privacy/mobile", "Mobile Privacy Policy"], ["/terms", "Terms of Service"]] },
];

/**
 * The footer: the page's stone breaks into a charcoal dot grid with a slow tide (designs.here's
 * dithered wave, flipped so it rises from below), then the solid band that holds the links.
 */
export function Footer() {
  return (
    <footer className="nx-footer">
      <div className="nx-foot-wave">
        <DitherWave />
      </div>
      <div className="nx-foot-body">
        <div className="container">
          <div className="nx-footer-top">
            <p className="nx-footer-line">The context layer for AI-first companies. On macOS and Windows.</p>
            <nav aria-label="Footer" className="nx-footer-cols">
              {COLS.map((c) => (
                <div key={c.title}>
                  <h2>{c.title}</h2>
                  <ul>
                    {c.links.map(([href, label]) => (
                      <li key={label}>
                        {href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          <p className="nx-footer-mark" aria-hidden>
            Nikxel
          </p>
        </div>
      </div>
    </footer>
  );
}
