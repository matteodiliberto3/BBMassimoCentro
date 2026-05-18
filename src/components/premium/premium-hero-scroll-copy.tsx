"use client";

import type { RefObject, ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionProps,
} from "framer-motion";

type PremiumHeroScrollCopyProps = {
  sectionRef: RefObject<HTMLElement | null>;
  reduce: boolean;
  children: ReactNode;
  className?: string;
} & Pick<MotionProps, "initial" | "animate" | "transition">;

export function PremiumHeroScrollCopy({
  sectionRef,
  reduce,
  children,
  className,
  initial,
  animate,
  transition,
}: PremiumHeroScrollCopyProps) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const scrollOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.85]);
  const scrollY = useTransform(scrollYProgress, [0, 0.45], [0, -12]);

  if (reduce) {
    return (
      <motion.div className={className} initial={initial} animate={animate} transition={transition}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={{ opacity: scrollOpacity, y: scrollY }}
    >
      <motion.div initial={initial} animate={animate} transition={transition}>
        {children}
      </motion.div>
    </motion.div>
  );
}
