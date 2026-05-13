import { ParallaxRoomCard } from "@/components/parallax-room-card";
import { galleryRooms } from "@/config/gallery";

export function RoomsSection() {
  return (
    <section
      id="camere"
      aria-labelledby="camere-heading"
      className="scroll-mt-24 bg-[#FAFAFA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B9A84]">
            Le camere
          </p>
          <h2
            id="camere-heading"
            className="font-serif text-3xl tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl"
          >
            Spazi pensati per riposare davvero
          </h2>
          <p className="text-lg leading-relaxed text-[#1A1A1A]/70">
            Atmosfera boutique: ogni tipologia è illustrata con un&apos;immagine dedicata, così
            puoi orientarti tra le proposte prima di prenotare.
          </p>
        </div>

        <div className="md:hidden">
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {galleryRooms.map((r) => (
              <ParallaxRoomCard key={r.title} {...r} />
            ))}
          </div>
        </div>

        <div className="hidden gap-8 md:grid md:grid-cols-3">
          {galleryRooms.map((r) => (
            <ParallaxRoomCard key={r.title} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
}
