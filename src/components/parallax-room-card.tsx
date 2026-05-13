"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { tapScale } from "@/components/motion/spring";

export type RoomCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  /** Seconda immagine (sempre diversa dalla principale) se il caricamento fallisce. */
  imageFallbackSrc: string;
  imageAlt: string;
};

export function ParallaxRoomCard({
  title,
  description,
  imageSrc,
  imageFallbackSrc,
  imageAlt,
}: RoomCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  const [activeSrc, setActiveSrc] = useState(imageSrc);
  useEffect(() => {
    setActiveSrc(imageSrc);
  }, [imageSrc]);

  return (
    <motion.article
      ref={ref}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex w-[min(88vw,320px)] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm sm:w-[300px] md:w-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1A1A]/5">
        <motion.div
          style={{ y }}
          className="absolute inset-x-0 -top-[10%] h-[120%] w-full will-change-transform"
        >
          <div className="relative h-full w-full">
            <Image
              key={activeSrc}
              src={activeSrc}
              alt={imageAlt}
              fill
              sizes="(max-width:768px) 88vw, 33vw"
              onError={() => {
                if (activeSrc !== imageFallbackSrc) {
                  setActiveSrc(imageFallbackSrc);
                }
              }}
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-serif text-2xl tracking-tight text-[#1A1A1A]">
          {title}
        </h3>
        <p className="text-base leading-relaxed text-[#1A1A1A]/70">
          {description}
        </p>
        <motion.a
          href="#prenota"
          whileTap={{ scale: tapScale }}
          className="mt-auto inline-flex min-h-[48px] items-center justify-center self-start rounded-full border border-[#1A1A1A]/15 px-5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#8B9A84]/60 hover:text-[#1A1A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2"
        >
          Richiedi questa camera
        </motion.a>
      </div>
    </motion.article>
  );
}
