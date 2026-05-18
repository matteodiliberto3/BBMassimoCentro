"use client";

import { useActionState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import {
  submitContactAction,
  type ContactActionState,
} from "@/app/actions/contact";
import { SiteContainer } from "@/components/site-container";
import { heroSpring } from "@/components/motion/spring";
import { PremiumBookingSuccess } from "@/components/premium/premium-booking-success";
import { PremiumSubmitButton } from "@/components/premium/premium-submit-button";

const initialState: ContactActionState = { ok: null };

export function PremiumBooking() {
  const reduce = useReducedMotion() === true;
  const [state, formAction, pending] = useActionState(
    submitContactAction,
    initialState,
  );

  return (
    <section
      id="prenota-premium"
      aria-labelledby="premium-prenota-heading"
      className="premium-section py-20 sm:py-24 lg:py-28"
    >
      <SiteContainer>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-10 lg:gap-x-10">
          <motion.header
            className="max-w-2xl space-y-4 md:col-span-10 md:col-start-1 md:space-y-5 lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={heroSpring}
          >
            <p className="premium-eyebrow">Prenotazione</p>
            <h2 id="premium-prenota-heading" className="premium-h2">
              Un solo passo per iniziare
            </h2>
            <p className="premium-body-muted">
              Compila il modulo con date e preferenze: ti risponderemo per confermare
              disponibilità, tariffa e dettagli di check-in.
            </p>
          </motion.header>

          <motion.form
            action={formAction}
            noValidate
            className="premium-panel space-y-6 rounded-[1.75rem] p-6 sm:space-y-8 sm:p-8 md:col-span-10 md:col-start-1 md:p-10 lg:col-span-8 lg:col-start-1"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ ...heroSpring, delay: reduce ? 0 : 0.06 }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                id="premium-name"
                name="name"
                label="Nome e cognome"
                autoComplete="name"
                error={state.ok === false ? state.errors.name : undefined}
                required
              />
              <Field
                id="premium-email"
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                error={state.ok === false ? state.errors.email : undefined}
                required
              />
            </div>

            <Field
              id="premium-phone"
              name="phone"
              label="Telefono (facoltativo)"
              type="tel"
              autoComplete="tel"
              error={state.ok === false ? state.errors.phone : undefined}
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                id="premium-checkIn"
                name="checkIn"
                label="Arrivo"
                type="date"
                error={state.ok === false ? state.errors.checkIn : undefined}
                required
              />
              <Field
                id="premium-checkOut"
                name="checkOut"
                label="Partenza"
                type="date"
                error={state.ok === false ? state.errors.checkOut : undefined}
                required
              />
            </div>

            <Field
              id="premium-guests"
              name="guests"
              label="Numero ospiti"
              placeholder="es. 2 adulti"
              error={state.ok === false ? state.errors.guests : undefined}
            />

            <div className="space-y-2">
              <label
                htmlFor="premium-message"
                className="premium-label block text-left"
              >
                Note o richieste particolari
              </label>
              <textarea
                id="premium-message"
                name="message"
                rows={4}
                placeholder="Bambini, orari di arrivo, esigenze di accessibilità…"
                className="premium-field w-full rounded-2xl px-4 py-4 shadow-inner shadow-black/40"
              />
              {state.ok === false && state.errors.message ? (
                <p className="text-left text-sm font-medium text-[var(--premium-error)]">
                  {state.errors.message}
                </p>
              ) : null}
            </div>

            {state.ok === false && state.errors.form ? (
              <p
                role="alert"
                className="rounded-2xl border px-4 py-3 text-left text-sm font-medium text-[var(--premium-error)]"
                style={{
                  borderColor: "var(--premium-error-border)",
                  backgroundColor: "var(--premium-error-surface)",
                }}
              >
                {state.errors.form}
              </p>
            ) : null}

            <PremiumBookingSuccess state={state} />

            <PremiumSubmitButton pending={pending}>
              {pending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  Invio in corso…
                </>
              ) : (
                "Invia richiesta"
              )}
            </PremiumSubmitButton>
          </motion.form>
        </div>
      </SiteContainer>
    </section>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  error,
  required,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2 text-left">
      <label htmlFor={id} className="premium-label block">
        {label}
        {required ? (
          <span className="pl-1 text-[var(--premium-error)]" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        className="premium-field h-14 w-full rounded-2xl px-4 shadow-inner shadow-black/40"
      />
      {error ? (
        <p className="text-sm font-medium text-[var(--premium-error)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
