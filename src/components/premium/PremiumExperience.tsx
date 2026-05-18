"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  galleryHeroPremium,
  galleryHeroPremiumAlt,
  galleryHeroPremiumFallback,
  galleryHeroPremiumFallbackAlt,
} from "@/config/gallery";
import { siteConfig } from "@/config/site";
import { consumeSkipPremiumHeroEnter } from "@/config/route-theme";
import { PremiumBooking } from "@/components/premium/premium-booking";
import { PremiumLocation } from "@/components/premium/premium-location";
import { PremiumRooms } from "@/components/premium/premium-rooms";
import { PremiumHeroScrollCopy } from "@/components/premium/premium-hero-scroll-copy";
import { PremiumRotatingLines } from "@/components/premium/premium-rotating-lines";
import { PremiumSmoothScroll } from "@/components/premium/premium-smooth-scroll";

const easeOut = [0.23, 1, 0.32, 1] as const;

const BLUR_DATA_URL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const PREMIUM_NAV_LINKS = [
  { href: "#camere", label: "Camere" },
  { href: "#dove-siamo", label: "Posizione" },
  { href: "#prenota-premium", label: "Prenota" },
] as const;

function HeroImage({
  heroSrc,
  onError,
}: {
  heroSrc: string;
  onError: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [heroSrc]);

  const alt =
    heroSrc === galleryHeroPremiumFallback
      ? galleryHeroPremiumFallbackAlt
      : galleryHeroPremiumAlt;

  return (
    <div
      className="premium-img-reveal absolute inset-0 overflow-hidden bg-[var(--premium-bg)]"
      data-loaded={loaded ? "true" : "false"}
    >
      <Image
        key={heroSrc}
        src={heroSrc}
        alt={alt}
        fill
        priority
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        onError={onError}
        onLoad={() => setLoaded(true)}
        className="object-cover object-center"
        sizes="100vw"
      />
    </div>
  );
}

export function PremiumExperience() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [heroSrc, setHeroSrc] = useState(galleryHeroPremium);
  const [skipHeroEnter] = useState(() => consumeSkipPremiumHeroEnter());
  const playHeroEnter = !reduce && !skipHeroEnter;

  const onHeroError = useCallback(() => {
    setHeroSrc((s) =>
      s !== galleryHeroPremiumFallback ? galleryHeroPremiumFallback : s,
    );
  }, []);

  return (
    <motion.div className="premium-root relative overflow-x-hidden">
      <PremiumSmoothScroll />
      <motion.section
        ref={heroRef}
        className="relative min-h-dvh w-full overflow-hidden"
        initial={playHeroEnter ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={
          playHeroEnter ? { duration: 0.32, ease: easeOut } : { duration: 0 }
        }
      >
        <div className="premium-grain premium-grain--hero" aria-hidden />

        <HeroImage heroSrc={heroSrc} onError={onHeroError} />

        <div className="premium-hero-scrim" aria-hidden />
        <div className="premium-hero-scrim-blur" aria-hidden />
        <div className="premium-hero-fade" aria-hidden />

        <div className="pointer-events-none absolute inset-0 z-[15] flex flex-col justify-end px-4 pb-[max(7rem,calc(env(safe-area-inset-bottom,0px)+5.5rem))] sm:px-8 md:pb-[max(8rem,calc(env(safe-area-inset-bottom,0px)+6rem))]">
          <div className="pointer-events-none mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <PremiumHeroScrollCopy
              sectionRef={heroRef}
              reduce={!!reduce}
              className="premium-hero-copy premium-hero-copy--offset pointer-events-none"
              initial={playHeroEnter ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: playHeroEnter ? 0.4 : 0,
                ease: easeOut,
                delay: playHeroEnter ? 0.08 : 0,
              }}
            >
              <p className="premium-eyebrow">{siteConfig.city} · centro</p>
              <h1 className="premium-h1 mt-2">{siteConfig.name}</h1>
              <PremiumRotatingLines />
              <p className="premium-hero-detail premium-hero-detail--address mt-5 font-medium">
                {siteConfig.address}
              </p>
              <a href="#camere" className="premium-hero-scroll-link premium-tap">
                Scopri le camere
              </a>
            </PremiumHeroScrollCopy>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
          <nav
            aria-label="Navigazione versione premium"
            className="premium-nav--overlay premium-hero-chrome pointer-events-auto mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8"
          >
            <Link
              href="/"
              className="premium-small premium-tap premium-link-standard premium-link-standard--overlay premium-focus-light inline-flex min-h-[44px] shrink-0 items-center font-medium underline-offset-4"
            >
              ← Standard
            </Link>
            <ul className="premium-nav-links">
              {PREMIUM_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </motion.section>

      <main>
        <PremiumRooms />
        <PremiumLocation />
        <PremiumBooking />
      </main>

      <footer className="premium-section py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="premium-h3">{siteConfig.name}</p>
          <p className="premium-body-small mt-2">{siteConfig.address}</p>
          <a
            href="#prenota-premium"
            className="premium-footer-cta premium-btn-ghost premium-tap premium-focus-light inline-flex font-semibold"
          >
            Prenota il soggiorno
          </a>
          <div>
            <Link
              href="/"
              className="premium-footer-standard-link premium-tap premium-focus-light"
            >
              Torna alla versione standard
            </Link>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
