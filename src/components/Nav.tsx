import Link from "next/link";
import { DEMO } from "@/lib/links";

const LINKS = [
  { href: "/#platform", label: "Platform" },
  { href: "/#organization", label: "Organization" },
  { href: "/#try", label: "Try it" },
  { href: "/#security", label: "Security" },
  // { href: "/setup", label: "Setup" }, // Setup page is off until the exe/dmg download flow replaces it (old page kept in src/app/_setup).
];

/** A plain bar on the page's ground: wordmark, four links, Sign in, Download and Book a demo. */
export function Nav({ active }: { active?: string }) {
  return (
    <header className="site-nav">
      <div className="container site-nav-row">
        <Link href="/" className="wordmark">
          {/* eslint-disable-next-line @next/next/no-img-element -- a 2KB mark; next/image adds nothing here */}
          <img src="/logo.png" alt="" width={28} height={27} />
          Nikxel
        </Link>
        <nav aria-label="Main" className="site-nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={active === l.href ? "page" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="site-nav-actions">
          <Link href="/sign-in" className="btn-pill light site-nav-signin">
            Sign in
          </Link>
          <Link href="/signup" className="btn-pill light">
            Download
          </Link>
          <a href={DEMO} className="btn-pill dark">
            Book a demo
          </a>
        </div>
      </div>
    </header>
  );
}
