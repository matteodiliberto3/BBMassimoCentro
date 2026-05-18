"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { buildBookingMailto } from "@/services/contact.service";
import type { ContactFormState } from "@/services/contact.service";

const easeOut = [0.23, 1, 0.32, 1] as const;

type PremiumBookingSuccessProps = {
  state: ContactFormState;
};

export function PremiumBookingSuccess({ state }: PremiumBookingSuccessProps) {
  const reduce = useReducedMotion() === true;
  const show = state.ok === true;

  return (
    <AnimatePresence mode="popLayout">
      {show ? (
        <motion.div
          key="booking-success"
          role="status"
          layout
          initial={reduce ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={reduce ? undefined : { opacity: 0, height: 0 }}
          transition={{
            duration: reduce ? 0 : 0.35,
            ease: easeOut,
            layout: { duration: reduce ? 0 : 0.35, ease: easeOut },
          }}
          className="overflow-hidden rounded-2xl border px-4 py-4 text-left text-[var(--premium-fg-muted)]"
          style={{
            borderColor: "var(--premium-success-border)",
            backgroundColor: "var(--premium-success-surface)",
          }}
        >
          <p className="premium-body font-medium">{state.message}</p>
          {state.data ? (
            <a
              className="premium-tap premium-btn-ghost premium-focus-light mt-4 inline-flex min-h-[48px] items-center justify-center rounded-full px-5 text-sm font-semibold underline-offset-4 hover:underline"
              href={buildBookingMailto(siteConfig.mailtoBooking, state.data)}
            >
              Apri bozza email sul tuo dispositivo
            </a>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
