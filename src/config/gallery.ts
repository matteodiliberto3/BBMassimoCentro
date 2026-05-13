/** Immagini Unsplash distinte: hero = Palermo reale; card camere con fallback se il CDN non risponde. */
const q = "auto=format&fit=crop&q=85";

/** Vista aerea su Palermo e costa (Unsplash — ricerca “Palermo aerial”). */
export const galleryHero = `https://images.unsplash.com/photo-1618225687595-75be91fc01d1?${q}&w=2400`;

/** Teatro Politeama Garibaldi / piazza teatri, Palermo (Unsplash — Dmitry Romanoff). */
export const galleryHeroFallback = `https://images.unsplash.com/photo-1749835059724-82154b0d8573?${q}&w=2400`;

export const galleryHeroAlt =
  "Vista aerea di Palermo con il tessuto urbano e il mare sullo sfondo";

export const galleryHeroFallbackAlt =
  "Facciata del Teatro Politeama Garibaldi, piazza centrale di Palermo";

export const galleryRooms = [
  {
    title: "Suite Massimo",
    description:
      "Luce naturale, letto king e zona relax. Ideale per chi desidera spazio e silenzio nel centro.",
    imageSrc: `https://images.unsplash.com/photo-1618773928121-c32242e63f39?${q}&w=1200`,
    imageFallbackSrc: `https://images.unsplash.com/photo-1611892440504-42a792e54d34?${q}&w=1200`,
    imageAlt: "Camera da letto calda con letto matrimoniale e lampade laterali",
  },
  {
    title: "Camera Verdi",
    description:
      "Atmosfera pulita, arredi essenziali e finiture curate. Perfetta per soggiorni brevi e romantici.",
    imageSrc: `https://images.unsplash.com/photo-1631049307264-da0ddb9a8b51?${q}&w=1200`,
    imageFallbackSrc: `https://images.unsplash.com/photo-1590490360182-c33d57733427?${q}&w=1200`,
    imageAlt: "Interno luminoso con letto bianco e testiera imbottita",
  },
  {
    title: "Loft Teatro",
    description:
      "Zona giorno luminosa, dettagli in legno e spazio per lavorare o leggere in tranquillità.",
    imageSrc: `https://images.unsplash.com/photo-1586105251267-72a756497a88?${q}&w=1200`,
    imageFallbackSrc: `https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?${q}&w=1200`,
    imageAlt: "Camera minimal con piante e letto basso",
  },
] as const;
