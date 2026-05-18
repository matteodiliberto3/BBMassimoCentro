import type { ReactNode } from "react";

/** Larghezza massima contenuti: ordine visivo su 4K e monitor ultra-larghi. */
export const SITE_MAX_W_CLASS = "max-w-[1280px]";

/** Padding orizzontale condiviso (scala Tailwind proporzionale). */
export const SITE_PAD_X_CLASS = "px-4 sm:px-6 lg:px-8";

type SiteContainerProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Container centrale del sito: allinea hero, sezioni, header e footer
 * sulla stessa colonna massima (1280px).
 */
export function SiteContainer({ children, className = "" }: SiteContainerProps) {
  return (
    <div
      className={`mx-auto w-full ${SITE_MAX_W_CLASS} ${SITE_PAD_X_CLASS} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
