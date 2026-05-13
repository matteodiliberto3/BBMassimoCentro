import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { RoomsSection } from "@/components/rooms-section";
import { LocationSection } from "@/components/location-section";
import { BookingSection } from "@/components/booking-section";
import { QuickActionsBar } from "@/components/quick-actions-bar";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main
        id="contenuto-principale"
        tabIndex={-1}
        className="flex flex-1 flex-col scroll-mt-24 pb-[calc(5.5rem+env(safe-area-inset-bottom))] outline-none md:pb-0"
      >
        <Hero />
        <RoomsSection />
        <LocationSection />
        <BookingSection />
      </main>
      <SiteFooter />
      <QuickActionsBar />
    </>
  );
}
