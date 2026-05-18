"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";

/** Abilita scroll morbido solo su /premium e solo senza prefers-reduced-motion. */
export function PremiumSmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "smooth";

    return () => {
      root.style.scrollBehavior = previous;
    };
  }, [reduce]);

  return null;
}
