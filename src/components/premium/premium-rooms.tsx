"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SiteContainer } from "@/components/site-container";
import { heroSpring, tapScale } from "@/components/motion/spring";
import { galleryRooms } from "@/config/gallery";

const reveal = heroSpring;

const roomRowContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const roomRowChild = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: heroSpring,
  },
};

export function PremiumRooms() {
  const reduce = useReducedMotion() === true;

  return (
    <section
      id="camere"
      aria-labelledby="premium-camere-heading"
      className="premium-section py-20 sm:py-24 lg:py-28"
    >
      <SiteContainer>
        <motion.header
          className="max-w-2xl space-y-4 md:space-y-5"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={reveal}
        >
          <p className="premium-eyebrow">Le camere</p>
          <h2 id="premium-camere-heading" className="premium-h2">
            Spazi pensati per riposare davvero
          </h2>
          <p className="premium-body-muted">
            Atmosfera boutique: ogni tipologia ha un carattere distinto. Scorri tra le
            proposte prima di inviare la richiesta.
          </p>
        </motion.header>

        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {galleryRooms.map((room, index) => (
            <PremiumRoomRow
              key={room.title}
              room={room}
              imageFirst={index % 2 === 1}
              reduce={reduce}
            />
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}

function PremiumRoomRow({
  room,
  imageFirst,
  reduce,
}: {
  room: (typeof galleryRooms)[number];
  imageFirst: boolean;
  reduce: boolean;
}) {
  const [src, setSrc] = useState<string>(room.imageSrc);

  useEffect(() => {
    setSrc(room.imageSrc);
  }, [room.imageSrc]);

  const figurePanelClasses = `premium-panel relative aspect-[16/10] overflow-hidden rounded-[1.35rem] md:col-span-7 md:row-start-1 ${
    imageFirst ? "md:col-start-1" : "md:col-start-6"
  }`;

  const copyClasses = `space-y-4 md:col-span-5 md:row-start-1 ${
    imageFirst ? "md:col-start-8" : "md:col-start-1"
  }`;

  const motionProps = reduce
    ? {}
    : {
        variants: roomRowContainer,
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "-40px" },
      };

  const childVariants = reduce ? undefined : roomRowChild;

  const figureBlock = (
    <motion.div
      variants={childVariants}
      className={`order-1 md:order-none ${figurePanelClasses}`}
    >
      <Image
        key={src}
        src={src}
        alt={room.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 58vw"
        onError={() => {
          if (src !== room.imageFallbackSrc) {
            setSrc(room.imageFallbackSrc);
          }
        }}
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.02]"
      />
    </motion.div>
  );

  const copyBlock = (
    <motion.div
      variants={childVariants}
      className={`order-2 md:order-none ${copyClasses}`}
    >
      <h3 className="premium-h3">{room.title}</h3>
      <p className="premium-body-muted">{room.description}</p>
      <motion.a
        href="#prenota-premium"
        whileTap={{ scale: reduce ? 1 : tapScale }}
        transition={heroSpring}
        className="premium-tap premium-link premium-link-action premium-focus-light inline-flex min-h-[48px] items-center underline-offset-4 hover:underline"
      >
        Richiedi disponibilità
      </motion.a>
    </motion.div>
  );

  return (
    <motion.article
      {...motionProps}
      className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10 lg:gap-12"
    >
      {imageFirst ? (
        <>
          {figureBlock}
          {copyBlock}
        </>
      ) : (
        <>
          {copyBlock}
          {figureBlock}
        </>
      )}
    </motion.article>
  );
}
