"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * A section's parts rise in once as it enters: heading, then text, then picture,
 * by `order` (80ms apart). Transform and opacity only; at rest under reduced
 * motion, and the <noscript> rule in layout shows everything without JS.
 */
export function Rise({ children, order = 0, className, as = "div" }: { children: ReactNode; order?: number; className?: string; as?: "div" | "li" }) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  if (reduce) return as === "li" ? <li className={className}>{children}</li> : <div className={className}>{children}</div>;
  return (
    <Tag
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: order * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
