/* eslint-disable @next/next/no-img-element */

// The tools Nikxel really connects to, in their own colours (public/icons, credits in icons-credits.json).
// Integrations, not customers: the line says so.
const TOOLS: [string, string][] = [
  ["gmail", "Gmail"],
  ["google-calendar", "Google Calendar"],
  ["google-meet", "Google Meet"],
  ["whatsapp", "WhatsApp"],
  ["slack", "Slack"],
  ["zoom", "Zoom"],
  ["teams", "Microsoft Teams"],
  ["odoo", "Odoo"],
  ["claude", "Claude Code"],
  ["openai", "Codex"],
];

/** The foot of the hero: what Nikxel plugs into, Sarvam's "India builds with" line in Nikxel's terms. Icons only on a phone. */
export function ToolStrip() {
  return (
    <div className="nx-strip">
      <div className="container">
        <p className="nx-strip-title">Connects the tools your company already runs</p>
        <ul className="nx-strip-row">
          {TOOLS.map(([icon, name]) => (
            <li key={icon} title={name}>
              <img src={`/icons/${icon}.svg`} alt="" width={22} height={22} className={icon === "odoo" ? "wide" : undefined} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
