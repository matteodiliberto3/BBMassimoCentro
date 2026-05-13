"use client";

import { motion } from "framer-motion";
import { tapScale } from "@/components/motion/spring";
import { siteConfig } from "@/config/site";

const links = [
  { href: "#camere", label: "Camere" },
  { href: "#dove-siamo", label: "Dove siamo" },
  { href: "#prenota", label: "Prenota" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/[0.06] bg-[#FAFAFA]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6">
        <a
          href="#contenuto-principale"
          className="group flex min-h-[44px] min-w-[44px] flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]"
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
          className="hidden items-center gap-1 md:flex"
        >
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
        </nav>
        <motion.div whileTap={{ scale: tapScale }} className="shrink-0">
          <a
            href="#prenota"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1A1A1A] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] shadow-sm transition-[box-shadow] hover:shadow-[0_0_0_1px_rgba(139,154,132,0.35),0_8px_24px_rgba(0,0,0,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]"
          >
            Disponibilità
          </a>
        </motion.div>
      </div>
    </header>
  );
}
