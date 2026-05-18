"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const easeOut = [0.23, 1, 0.32, 1] as const;

/** Spring più reattivo del reveal di sezione — adatto al tap. */
const submitSpring = {
  type: "spring" as const,
  stiffness: 380,
  damping: 24,
};

type PremiumSubmitButtonProps = {
  pending: boolean;
  children: ReactNode;
};

export function PremiumSubmitButton({ pending, children }: PremiumSubmitButtonProps) {
  const reduce = useReducedMotion() === true;
  const interactive = !reduce && !pending;

  return (
    <motion.button
      type="submit"
      disabled={pending}
      whileHover={
        interactive
          ? {
              y: -2,
              transition: { duration: 0.22, ease: easeOut },
            }
          : undefined
      }
      whileTap={
        interactive
          ? {
              y: 1,
              scale: 0.97,
              transition: submitSpring,
            }
          : undefined
      }
      className="premium-cta premium-cta-submit premium-focus inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full disabled:cursor-not-allowed disabled:opacity-55"
    >
      {children}
    </motion.button>
  );
}
