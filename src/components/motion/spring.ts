import type { Transition } from "framer-motion";

/** Curva più decisa rispetto agli easing CSS predefiniti (vedi design engineering). */
export const easeOutStrong: [number, number, number, number] = [
  0.23, 1, 0.32, 1,
];

export const heroSpring: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
};

export const tapScale = 0.97;
