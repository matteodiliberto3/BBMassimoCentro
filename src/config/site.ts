/**
 * Configurazione pubblica. Per Call e WhatsApp imposta le variabili d'ambiente:
 * - NEXT_PUBLIC_BNB_PHONE (es. +39 091 1234567)
 * - NEXT_PUBLIC_BNB_WHATSAPP_E164 (solo cifre, es. 393331234567)
 * Se mancano, la barra rapida usa fallback accessibili (Instagram / prenotazione).
 */
const rawPhone = process.env.NEXT_PUBLIC_BNB_PHONE?.trim() ?? "";
const rawWa = process.env.NEXT_PUBLIC_BNB_WHATSAPP_E164?.replace(/\D/g, "") ?? "";

export const siteConfig = {
  name: "B&B Massimo Centro",
  tagline:
    "Nel cuore antico di Palermo, silenzio, luce e una casa che sembra sempre tua.",
  description:
    "Ospitalità boutique nel centro di Palermo, su Via Mariano Stabile. Camere curate, colazione e accoglienza familiare.",
  city: "Palermo",
  region: "Sicilia",
  country: "Italia",
  address: "Via Mariano Stabile 261, 90139 Palermo",
  coordinates: { lat: 38.1219635, lng: 13.3551554 } as const,
  instagram: "https://www.instagram.com/bbmassimocentro",
  mailtoBooking:
    process.env.NEXT_PUBLIC_BNB_EMAIL ?? "info@bbmassimocentro.it",
  phoneDisplay: rawPhone,
  telHref: rawPhone ? `tel:${rawPhone.replace(/\s/g, "")}` : null,
  whatsappHref: rawWa ? `https://wa.me/${rawWa}` : null,
} as const;
