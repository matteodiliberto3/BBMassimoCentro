import { InstagramIcon } from "@/components/icons/instagram-icon";
import { SiteContainer } from "@/components/site-container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/[0.06] bg-[#1A1A1A] py-14 text-[#FAFAFA] sm:py-16">
      <SiteContainer className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <p className="font-serif text-2xl tracking-tight">{siteConfig.name}</p>
          <p className="max-w-sm text-base leading-relaxed text-[#FAFAFA]/75">
            {siteConfig.description}
          </p>
        </div>
        <div className="flex flex-col gap-4 text-sm">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-[#FAFAFA] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
          >
            <InstagramIcon className="h-5 w-5" aria-hidden />
            Instagram
          </a>
          <a
            href="#prenota"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#FAFAFA] px-5 py-3 text-center font-semibold text-[#1A1A1A] transition-shadow hover:shadow-[0_0_0_1px_rgba(139,154,132,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
          >
            Richiedi disponibilità
          </a>
        </div>
      </SiteContainer>
      <SiteContainer className="mt-10 text-center text-xs text-[#FAFAFA]/45 sm:mt-12 sm:text-left">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. Tutti i diritti riservati.
        </p>
      </SiteContainer>
    </footer>
  );
}
