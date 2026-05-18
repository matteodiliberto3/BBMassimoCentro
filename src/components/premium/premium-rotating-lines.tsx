"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { premiumHeroLines } from "@/config/premium-copy";

const easeOut = [0.23, 1, 0.32, 1] as const;

const ROTATE_MS = 6200;

const lineTransition = {
  duration: 0.48,
  ease: easeOut,
};

export function PremiumRotatingLines() {
  const reduce = useReducedMotion() === true;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || premiumHeroLines.length < 2) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % premiumHeroLines.length);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [reduce]);

  const line = premiumHeroLines[index];

  return (
    <p
      className="premium-hero-tagline premium-hero-tagline--rotate mt-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="sr-only">Messaggio: </span>
      {reduce ? (
        <span className="block max-w-[38ch] text-pretty">{line}</span>
      ) : (
        <span className="premium-hero-tagline-track relative block">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              className="premium-hero-tagline-line absolute inset-x-0 top-0 block max-w-[38ch] text-pretty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={lineTransition}
            >
              {line}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </p>
  );
}
