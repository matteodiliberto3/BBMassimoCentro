"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { heroSpring, tapScale } from "@/components/motion/spring";
import { siteConfig } from "@/config/site";
import {
  galleryHero,
  galleryHeroAlt,
  galleryHeroFallback,
  galleryHeroFallbackAlt,
} from "@/config/gallery";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: heroSpring,
  },
};

export function Hero() {
  const reduce = useReducedMotion();
  const [heroSrc, setHeroSrc] = useState(galleryHero);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100dvh] items-end overflow-hidden bg-[#1A1A1A] pb-28 pt-24 sm:pb-24 md:items-center md:pb-20"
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
          className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/92 via-[#1A1A1A]/45 to-[#1A1A1A]/25"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? { opacity: 1, y: 0 } : "hidden"}
          animate={reduce ? { opacity: 1, y: 0 } : "show"}
          className="max-w-2xl space-y-6 text-[#FAFAFA]"
        >
          <motion.p
            variants={reduce ? undefined : item}
            className="text-sm font-medium uppercase tracking-[0.22em] text-[#FAFAFA]/80"
          >
            Boutique stay · {siteConfig.city}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={reduce ? undefined : item}
            className="font-serif text-4xl leading-[1.12] tracking-tight sm:text-5xl md:text-6xl"
          >
            {siteConfig.tagline}
          </motion.h1>
          <motion.p
            variants={reduce ? undefined : item}
            className="max-w-xl text-lg leading-relaxed text-[#FAFAFA]/85 sm:text-xl"
          >
            Camere silenziose nel centro, colazione curata e ospitalità familiare.
            Su Via Mariano Stabile, a pochi minuti da Politeama e dai quartieri più vivi.
          </motion.p>
          <motion.div
            variants={reduce ? undefined : item}
            className="flex flex-wrap gap-3 pt-2"
          >
            <motion.a
              href="#prenota"
              whileTap={{ scale: tapScale }}
              className="inline-flex min-h-[52px] min-w-[52px] items-center justify-center rounded-full bg-[#FAFAFA] px-8 text-base font-semibold text-[#1A1A1A] shadow-lg shadow-black/20 transition-shadow hover:shadow-[0_0_0_1px_rgba(250,250,250,0.2),0_12px_40px_rgba(0,0,0,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
            >
              Prenota il soggiorno
            </motion.a>
            <motion.a
              href="#camere"
              whileTap={{ scale: tapScale }}
              className="inline-flex min-h-[52px] min-w-[52px] items-center justify-center rounded-full border border-white/35 bg-white/5 px-8 text-base font-semibold text-[#FAFAFA] backdrop-blur-sm transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
            >
              Scopri le camere
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
