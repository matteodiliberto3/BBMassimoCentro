"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  isCrossThemeSwitch,
  isPremiumPath,
  markSkipPremiumHeroEnter,
  markSkipStandardHeroEnter,
  pageBackgroundForPath,
} from "@/config/route-theme";

function syncDocumentBackground(pathname: string) {
  const bg = pageBackgroundForPath(pathname);
  document.documentElement.style.backgroundColor = bg;
  document.body.style.backgroundColor = bg;
}

/** Sync sfondo documento su / ↔ /premium; nessun fade di pagina (motion solo in-page). */
export function RouteThemeTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const prev = prevPathRef.current;
    if (prev !== null && prev !== pathname && isCrossThemeSwitch(prev, pathname)) {
      if (isPremiumPath(pathname)) {
        markSkipPremiumHeroEnter();
      } else if (pathname === "/") {
        markSkipStandardHeroEnter();
      }
    }
    prevPathRef.current = pathname;
    syncDocumentBackground(pathname);
  }, [pathname]);

  return <>{children}</>;
}
