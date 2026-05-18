"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { tapScale } from "@/components/motion/spring";
import { SiteContainer } from "@/components/site-container";
import { siteConfig } from "@/config/site";

const links = [
  { href: "#camere", label: "Camere" },
  { href: "#dove-siamo", label: "Dove siamo" },
  { href: "#prenota", label: "Prenota" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/[0.06] bg-[#FAFAFA]/85 backdrop-blur-md">
      <SiteContainer className="flex min-h-16 flex-wrap items-center gap-x-3 gap-y-2 py-2 sm:h-[4.25rem] sm:flex-nowrap sm:gap-4 sm:py-0">
        <a
          href="#contenuto-principale"
          className="group order-1 flex min-h-[44px] min-w-0 flex-shrink-0 flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] sm:order-none"
        >
          <span className="font-serif text-lg tracking-tight text-[#1A1A1A] sm:text-xl">
            {siteConfig.name}
          </span>
          <span className="text-xs font-medium text-[#1A1A1A]/55">
            {siteConfig.city}
          </span>
        </a>
        <nav
          aria-label="Sezioni principali"
          className="order-4 hidden w-full flex-none justify-center md:order-none md:flex md:flex-1 md:w-auto"
        >
          <div className="flex items-center gap-1">
            {links.map((l) => (
              <motion.div key={l.href} whileTap={{ scale: tapScale }}>
                <a
                  href={l.href}
                  className="group relative min-h-[44px] min-w-[44px] px-4 py-2 text-sm font-medium text-[#1A1A1A]/80 transition-colors hover:text-[#1A1A1A] focus:outline-none focus-visible:text-[#1A1A1A] focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]"
                >
                  <span className="relative z-10">{l.label}</span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[#8B9A84] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100"
                  />
                </a>
              </motion.div>
            ))}
          </div>
        </nav>
        <div className="order-2 ml-auto flex min-w-0 shrink-0 flex-nowrap items-center gap-3 sm:order-none sm:ml-0 sm:gap-4">
          <motion.div whileTap={{ scale: tapScale }} className="shrink-0">
            <a
              href="#prenota"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1A1A1A] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] shadow-sm transition-shadow hover:shadow-[0_0_0_1px_rgba(139,154,132,0.35),0_8px_24px_rgba(0,0,0,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] sm:px-5"
            >
              Disponibilità
            </a>
          </motion.div>
          <motion.div whileTap={{ scale: tapScale }} className="shrink-0">
            <Link
              href="/premium"
              className="inline-flex max-w-[9.5rem] min-h-[44px] shrink items-center text-balance py-2 text-right text-[clamp(0.6875rem,0.58rem+0.35vw,0.8125rem)] font-normal leading-snug tracking-wide text-[#1A1A1A]/45 underline decoration-[#1A1A1A]/15 underline-offset-4 transition-colors hover:text-[#1A1A1A]/75 hover:decoration-[#1A1A1A]/35 focus:outline-none focus-visible:text-[#1A1A1A] focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] sm:max-w-none sm:text-left sm:leading-tight sm:tracking-normal sm:no-underline sm:hover:underline"
            >
              Vai alla versione premium
            </Link>
          </motion.div>
        </div>
      </SiteContainer>
    </header>
  );
}
