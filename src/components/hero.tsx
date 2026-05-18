"use client";

import Image from "next/image";
import { useState } from "react";
import { consumeSkipStandardHeroEnter } from "@/config/route-theme";
import { motion, useReducedMotion } from "framer-motion";
import { tapScale } from "@/components/motion/spring";
import { SiteContainer } from "@/components/site-container";
import { siteConfig } from "@/config/site";
import {
  galleryHero,
  galleryHeroAlt,
  galleryHeroFallback,
  galleryHeroFallbackAlt,
} from "@/config/gallery";

/** Titolo hero (sito standard): come layout originale, non usa `siteConfig.tagline` (anche in premium). */
const HERO_HEADLINE = "Sentirsi a casa, nel cuore di Palermo.";

const HERO_LEAD =
  "Camere silenziose nel centro, colazione curata e ospitalità familiare. Su Via Mariano Stabile, a pochi minuti da Politeama e dai quartieri più vivi.";

const easeOrganic: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.06 },
  },
};

const eyebrowVariant = {
  hidden: { opacity: 0, y: 6 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOrganic },
  },
};

const titleVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: easeOrganic },
  },
};

const leadVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.44, ease: easeOrganic },
  },
};

const ctaVariant = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOrganic, delay: 0.1 },
  },
};

export function Hero() {
  const reduce = useReducedMotion();
  const [heroSrc, setHeroSrc] = useState(galleryHero);
  const [skipEnter] = useState(() => consumeSkipStandardHeroEnter());
  const instantEnter = reduce || skipEnter;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-dvh flex-col justify-end overflow-hidden bg-[#141210] pb-20 pt-28 sm:pb-24 sm:pt-32 md:justify-center md:pb-28 md:pt-32"
    >
      <div className="absolute inset-0">
        <Image
          key={heroSrc}
          src={heroSrc}
          alt={
            heroSrc === galleryHeroFallback
              ? galleryHeroFallbackAlt
              : galleryHeroAlt
          }
          fill
          priority
          onError={() => {
            if (heroSrc !== galleryHeroFallback) {
              setHeroSrc(galleryHeroFallback);
            }
          }}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-black/40 via-black/25 to-black/55"
          aria-hidden
        />
      </div>

      <SiteContainer className="relative z-10 text-left">
        <motion.div
          variants={instantEnter ? undefined : container}
          initial={instantEnter ? "show" : "hidden"}
          animate="show"
          className="max-w-2xl pb-4 md:pb-0"
        >
          <motion.p
            variants={instantEnter ? undefined : eyebrowVariant}
            className="text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-white/85 sm:text-xs"
          >
            Boutique stay · {siteConfig.city}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={instantEnter ? undefined : titleVariant}
            className="mt-4 text-balance font-serif text-[clamp(1.875rem,1.35rem+2.2vw,3.25rem)] font-normal leading-[1.12] tracking-tight text-white sm:mt-5"
          >
            {HERO_HEADLINE}
          </motion.h1>
          <motion.p
            variants={instantEnter ? undefined : leadVariant}
            className="mt-5 max-w-prose text-pretty font-sans text-base leading-relaxed text-white/92 sm:mt-6 sm:text-lg"
          >
            {HERO_LEAD}
          </motion.p>
          <motion.div
            variants={instantEnter ? undefined : ctaVariant}
            className="mt-8 flex flex-wrap gap-3 sm:mt-10"
          >
            <motion.a
              href="#prenota"
              whileTap={{ scale: tapScale }}
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-white px-7 text-[0.9375rem] font-semibold text-[#141210] shadow-md shadow-black/20 transition-shadow hover:shadow-lg hover:shadow-black/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/60 sm:min-h-[52px] sm:px-8 sm:text-base"
            >
              Prenota il soggiorno
            </motion.a>
            <motion.a
              href="#camere"
              whileTap={{ scale: tapScale }}
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full border border-white/35 bg-black/15 px-7 text-[0.9375rem] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/60 sm:min-h-[52px] sm:px-8 sm:text-base"
            >
              Scopri le camere
            </motion.a>
          </motion.div>
        </motion.div>
      </SiteContainer>
    </section>
  );
}
