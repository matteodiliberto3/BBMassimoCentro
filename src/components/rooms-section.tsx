import { ParallaxRoomCard } from "@/components/parallax-room-card";
import { SiteContainer } from "@/components/site-container";
import { galleryRooms } from "@/config/gallery";

export function RoomsSection() {
  return (
    <section
      id="camere"
      aria-labelledby="camere-heading"
      className="scroll-mt-24 bg-[#FAFAFA] py-20 sm:py-24 lg:py-28"
    >
      <SiteContainer>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-10 lg:gap-x-10 lg:gap-y-12">
          <div className="space-y-4 md:col-span-12 md:space-y-6 lg:max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B9A84]">
              Le camere
            </p>
            <h2
              id="camere-heading"
              className="font-serif text-3xl tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl"
            >
              Spazi pensati per riposare davvero
            </h2>
            <p className="text-lg leading-relaxed text-[#1A1A1A]/70 md:text-xl">
              Atmosfera boutique: ogni tipologia è illustrata con un&apos;immagine dedicata, così
              puoi orientarti tra le proposte prima di prenotare.
            </p>
          </div>

          <div className="md:col-span-12 md:hidden">
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] sm:-mx-6 sm:gap-6 sm:px-6 lg:-mx-8 lg:gap-8 lg:px-8 [&::-webkit-scrollbar]:hidden">
              {galleryRooms.map((r) => (
                <ParallaxRoomCard key={r.title} {...r} />
              ))}
            </div>
          </div>

          <div className="hidden md:col-span-12 md:grid md:grid-cols-3 md:gap-6 lg:gap-8">
            {galleryRooms.map((r) => (
              <ParallaxRoomCard key={r.title} {...r} />
            ))}
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
