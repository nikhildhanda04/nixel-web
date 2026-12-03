/* eslint-disable @next/next/no-img-element */
import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * A guide screenshot: public/manual/<name>.webp (or .png) when it's there, otherwise a slot that says what to
 * capture. Read at build time (the guide's pages are prerendered), so a new PNG shows on the next deploy.
 */
export function Shot({ name, capture, alt }: { name: string; capture: string; alt: string }) {
  const file = ["webp", "png"].map((ext) => `${name}.${ext}`).find((f) => existsSync(join(process.cwd(), "public", "manual", f)));
  if (file) return <img className="nx-shotimg" src={`/manual/${file}`} alt={alt} loading="lazy" />;
  return (
    <div className="nx-slot" role="img" aria-label={`Screenshot to come: ${capture}`}>
      <b>{name}.png</b>
      <span>{capture}</span>
    </div>
  );
}
