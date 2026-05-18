/** Immagini Unsplash distinte: hero allineata a “casa / centro / premium”; fallback se il CDN non risponde. */
const q = "auto=format&fit=crop&q=85";

/**
 * Tre direzioni visive consigliate (coerenza con il copy “casa · centro · premium”):
 *
 * **A — Attuale `galleryHero`:** facciata teatro / piazza nel centro — landmark, luce su pietra, senso “premium urbano”.
 * **B — Alternativa:** vicolo o prospetto barocco stretto — “centro storico” letterale; cercare Unsplash “Palermo old town street”.
 * **C — Alternativa:** interno boutique caldo (letto, luce naturale) — “casa” e ospitalità; es. stessa famiglia delle foto camere ma formato orizzontale 2400px.
 *
 * Per cambiare direzione: sostituisci `galleryHero` con URL coerente e aggiorna `galleryHeroAlt`.
 */

/** Teatro Politeama / piazza teatri, Palermo (centro, architettura civica). */
export const galleryHero = `https://images.unsplash.com/photo-1749835059724-82154b0d8573?${q}&w=2400`;

/** Vista aerea sul tessuto urbano di Palermo (seconda scelta se la primaria non carica). */
export const galleryHeroFallback = `https://images.unsplash.com/photo-1618225687595-75be91fc01d1?${q}&w=2400`;

export const galleryHeroAlt =
  "Facciata del Teatro Politeama Garibaldi e piazza nel centro di Palermo";

export const galleryHeroFallbackAlt =
  "Vista aerea di Palermo con il tessuto urbano e il mare sullo sfondo";

/** Hero route /premium: interno boutique (distinto dalla facciata del sito standard). */
export const galleryHeroPremium = `https://images.unsplash.com/photo-1618773928121-c32242e63f39?${q}&w=2400`;

export const galleryHeroPremiumFallback = `https://images.unsplash.com/photo-1586105251267-72a756497a88?${q}&w=2400`;

export const galleryHeroPremiumAlt =
  "Interno boutique luminoso con letto matrimoniale e luce naturale";

export const galleryHeroPremiumFallbackAlt =
  "Camera minimal con piante e atmosfera calda";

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
