import { LeafletMap } from "@/components/leaflet-map";
import { siteConfig } from "@/config/site";

export function LocationSection() {
  return (
    <section
      id="dove-siamo"
      aria-labelledby="dove-heading"
      className="scroll-mt-24 border-t border-black/[0.06] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B9A84]">
            Posizione
          </p>
          <h2
            id="dove-heading"
            className="font-serif text-3xl tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl"
          >
            Nel cuore di Palermo, a portata di passeggiata
          </h2>
          <p className="text-lg leading-relaxed text-[#1A1A1A]/70">
            Collegamenti comodi verso Politeama, i mercati storici, Teatro Massimo e il mare.
            L&apos;indirizzo esatto e le indicazioni per il parcheggio le riceverai
            in conferma di prenotazione.
          </p>
          <p className="text-base font-medium text-[#1A1A1A]">
            {siteConfig.address}
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${siteConfig.name} ${siteConfig.address}`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] min-w-[52px] items-center justify-center self-start rounded-full bg-[#1A1A1A] px-7 text-base font-semibold text-[#FAFAFA] transition-shadow hover:shadow-[0_0_0_1px_rgba(139,154,132,0.35),0_10px_28px_rgba(0,0,0,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2"
          >
            Apri in Google Maps
          </a>
        </div>
        <LeafletMap />
      </div>
    </section>
  );
}
