"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Sprite } from "./Sprite";
import { DEMO } from "@/lib/links";
import { ToolStrip } from "./ToolStrip";

/**
 * The first screen: a human hand reaches for the AI's, and Nikxel is the spark
 * between them. Cut-outs in public/hero (made with Gemini, keyed from green,
 * Bayer-dithered into four ink tones);
 * site.css lines the fingertips up from each image's measured tip height.
 * They slide in once on load (CSS) and drift apart as the page scrolls.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const spread = useTransform(scrollY, [0, 700], [0, 90]);
  const left = useTransform(spread, (v) => -v);
  const rise = useTransform(scrollY, [0, 700], [0, -36]);

  return (
    <section className="nx-hero" aria-labelledby="hero-title">
      <div className="container nx-hero-copy">
        <p className="nx-hero-script nx-enter" style={{ ["--d" as string]: "0ms" }}>
          Local-first context for AI-first companies
        </p>
        <h1 id="hero-title" className="nx-hero-title nx-enter" style={{ ["--d" as string]: "80ms" }}>
          One memory for
          <br />
          your whole company.
        </h1>
        <p className="nx-hero-lead nx-enter" style={{ ["--d" as string]: "160ms" }}>
          Nikxel learns how your team works, keeps every project’s context, and runs the work in between.
        </p>
        <div className="nx-hero-actions nx-enter" style={{ ["--d" as string]: "240ms" }}>
          <a href={DEMO} className="btn-pill dark big">
            Book a demo
          </a>
          <Link href="/sign-in" className="btn-pill light big">
            Sign up
          </Link>
        </div>
      </div>

      {/* The foot: the arms stand on the tools bar. */}
      <div className="nx-hero-foot">
        <div className="nx-hero-stage" aria-hidden>
          <motion.div className="nx-hand-wrap l" style={reduce ? undefined : { x: left }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/hand-human.webp" alt="" width={1149} height={636} className="nx-hand l" fetchPriority="high" />
          </motion.div>
          <motion.div className="nx-spark" style={reduce ? undefined : { y: rise }}>
            <div className="nx-spark-float">
              <Sprite mood="idle" size={128} className="nx-spark-big" />
              <Sprite mood="idle" size={64} className="nx-spark-small" />
            </div>
          </motion.div>
          <motion.div className="nx-hand-wrap r" style={reduce ? undefined : { x: spread }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/hand-machine.webp" alt="" width={1032} height={405} className="nx-hand r" fetchPriority="high" />
          </motion.div>
        </div>
        <ToolStrip />
      </div>
    </section>
  );
}
