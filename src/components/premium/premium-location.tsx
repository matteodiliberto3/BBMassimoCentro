"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LeafletMap } from "@/components/leaflet-map";
import { SiteContainer } from "@/components/site-container";
import { heroSpring } from "@/components/motion/spring";
import { siteConfig } from "@/config/site";

const reveal = heroSpring;

export function PremiumLocation() {
  const reduce = useReducedMotion() === true;

  return (
    <section
      id="dove-siamo"
      aria-labelledby="premium-dove-heading"
      className="premium-section py-20 sm:py-24 lg:py-28"
    >
      <SiteContainer>
        <motion.div
          className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-12 lg:gap-x-10"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={reveal}
        >
          <div className="space-y-5 md:col-span-5 md:space-y-6">
            <p className="premium-eyebrow">Posizione</p>
            <h2 id="premium-dove-heading" className="premium-h2">
              Nel cuore di Palermo, a portata di passeggiata
            </h2>
            <p className="premium-body-muted">
              Collegamenti comodi verso Politeama, i mercati storici, Teatro Massimo e il mare.
              L&apos;indirizzo preciso e le indicazioni per il parcheggio arrivano in conferma di
              prenotazione.
            </p>
            <p className="premium-body font-medium">
              {siteConfig.address}
            </p>
            <motion.a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${siteConfig.name} ${siteConfig.address}`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: reduce ? 1 : 0.97 }}
              transition={heroSpring}
              className="premium-tap premium-btn-ghost premium-focus-light inline-flex min-h-[52px] min-w-[52px] items-center justify-center self-start rounded-full px-7 backdrop-blur-sm transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
            >
              Apri in Google Maps
            </motion.a>
          </div>

          <div className="min-h-[280px] md:col-span-7">
            <LeafletMap theme="dark" />
          </div>
        </motion.div>
      </SiteContainer>
    </section>
  );
}
