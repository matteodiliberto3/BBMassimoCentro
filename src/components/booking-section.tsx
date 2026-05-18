"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import {
  submitContactAction,
  type ContactActionState,
} from "@/app/actions/contact";
import { SiteContainer } from "@/components/site-container";
import { siteConfig } from "@/config/site";
import { tapScale } from "@/components/motion/spring";
import { buildBookingMailto } from "@/services/contact.service";

const initialState: ContactActionState = { ok: null };

export function BookingSection() {
  const [state, formAction, pending] = useActionState(
    submitContactAction,
    initialState,
  );

  return (
    <section
      id="prenota"
      aria-labelledby="prenota-heading"
      className="scroll-mt-24 bg-[#F3F1EC] py-20 sm:py-24 lg:py-28"
    >
      <SiteContainer>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-10 lg:gap-x-10">
          <div className="space-y-4 text-center md:col-span-10 md:col-start-2 md:space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B9A84]">
              Prenotazione
            </p>
            <h2
              id="prenota-heading"
              className="font-serif text-3xl tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl"
            >
              Un solo passo per iniziare
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#1A1A1A]/70 md:text-xl">
              Compila il modulo con date e preferenze: ti risponderemo per
              confermare disponibilità, tariffa e dettagli di check-in.
            </p>
          </div>

          <motion.form
            action={formAction}
            noValidate
            className="space-y-6 rounded-3xl border border-black/[0.06] bg-[#FAFAFA] p-6 shadow-sm sm:space-y-8 sm:p-8 md:col-span-8 md:col-start-3 md:p-10 lg:col-span-6 lg:col-start-4"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
          >
          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              id="name"
              name="name"
              label="Nome e cognome"
              autoComplete="name"
              error={state.ok === false ? state.errors.name : undefined}
              required
            />
            <Field
              id="email"
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              error={state.ok === false ? state.errors.email : undefined}
              required
            />
          </div>

          <Field
            id="phone"
            name="phone"
            label="Telefono (facoltativo)"
            type="tel"
            autoComplete="tel"
            error={state.ok === false ? state.errors.phone : undefined}
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              id="checkIn"
              name="checkIn"
              label="Arrivo"
              type="date"
              error={state.ok === false ? state.errors.checkIn : undefined}
              required
            />
            <Field
              id="checkOut"
              name="checkOut"
              label="Partenza"
              type="date"
              error={state.ok === false ? state.errors.checkOut : undefined}
              required
            />
          </div>

          <Field
            id="guests"
            name="guests"
            label="Numero ospiti"
            placeholder="es. 2 adulti"
            error={state.ok === false ? state.errors.guests : undefined}
          />

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="block text-left text-base font-semibold text-[#1A1A1A]"
            >
              Note o richieste particolari
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Bambini, orari di arrivo, esigenze di accessibilità…"
              className="w-full rounded-2xl border border-black/[0.08] bg-white px-4 py-4 text-lg text-[#1A1A1A] shadow-inner shadow-black/[0.02] outline-none ring-[#8B9A84]/0 transition-[box-shadow] placeholder:text-[#1A1A1A]/35 focus:ring-2 focus:ring-[#8B9A84]"
            />
            {state.ok === false && state.errors.message ? (
              <p className="text-left text-sm font-medium text-red-700">
                {state.errors.message}
              </p>
            ) : null}
          </div>

          {state.ok === false && state.errors.form ? (
            <p
              role="alert"
              className="rounded-2xl bg-red-50 px-4 py-3 text-left text-sm font-medium text-red-800"
            >
              {state.errors.form}
            </p>
          ) : null}

          {state.ok === true ? (
            <div
              role="status"
              className="space-y-4 rounded-2xl bg-[#E8EDE4] px-4 py-4 text-left text-[#1A1A1A]"
            >
              <p className="text-base font-medium">{state.message}</p>
              {state.data ? (
                <a
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-white px-5 text-sm font-semibold text-[#1A1A1A] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84]"
                  href={buildBookingMailto(siteConfig.mailtoBooking, state.data)}
                >
                  Apri bozza email sul tuo dispositivo
                </a>
              ) : null}
            </div>
          ) : null}

          <motion.button
            type="submit"
            disabled={pending}
            whileTap={{ scale: pending ? 1 : tapScale }}
            className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#1A1A1A] text-lg font-semibold text-[#FAFAFA] shadow-md transition-[box-shadow] hover:shadow-[0_0_0_1px_rgba(139,154,132,0.35),0_12px_32px_rgba(0,0,0,0.18)] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]"
          >
            {pending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                Invio in corso…
              </>
            ) : (
              "Invia richiesta"
            )}
          </motion.button>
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
      <label htmlFor={id} className="block text-base font-semibold text-[#1A1A1A]">
        {label}
        {required ? (
          <span className="pl-1 text-red-700" aria-hidden>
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
        className="h-14 w-full rounded-2xl border border-black/[0.08] bg-white px-4 text-lg text-[#1A1A1A] shadow-inner shadow-black/[0.02] outline-none ring-[#8B9A84]/0 transition-[box-shadow] placeholder:text-[#1A1A1A]/35 focus:ring-2 focus:ring-[#8B9A84]"
      />
      {error ? (
        <p className="text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
