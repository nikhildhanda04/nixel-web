import type { Metadata } from "next";
import { Caveat, Figtree, Fraunces } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

// Figtree: the free face nearest Sarvam's Matter (commercial, Displaay).
const body = Figtree({
  variable: "--nf-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const serif = Fraunces({
  variable: "--nf-serif",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const hand = Caveat({
  variable: "--nf-hand",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Nikxel — the context layer for AI-first companies",
  description:
    "Nikxel turns your company's meetings, WhatsApp, Gmail and ERP into shared context your teams can ask, act on and hand over. Local-first on macOS and Windows: nothing reaches your team until someone clicks Send.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${serif.variable} ${hand.variable}`}>
      <body className="min-h-full overflow-x-clip">
        {/* Turbulence filters that give pills, blobs and cards their hand-cut edges. */}
        <svg width="0" height="0" className="absolute" aria-hidden>
          <filter id="wob">
            <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="6" />
          </filter>
          <filter id="wobs">
            <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="9" />
            <feDisplacementMap in="SourceGraphic" scale="3" />
          </filter>
        </svg>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
