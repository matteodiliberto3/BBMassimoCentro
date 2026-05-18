/** Sfondi documento per evitare flash chiaro/scuro tra / e /premium. */
export const STANDARD_PAGE_BG = "#FAFAFA";
export const PREMIUM_PAGE_BG = "#0d0d0d";

const SKIP_PREMIUM_HERO_ENTER_KEY = "bb-skip-premium-hero-enter";
const SKIP_STANDARD_HERO_ENTER_KEY = "bb-skip-standard-hero-enter";

export function isPremiumPath(pathname: string): boolean {
  return pathname === "/premium" || pathname.startsWith("/premium/");
}

export function isThemeSwitchPath(pathname: string): boolean {
  return pathname === "/" || isPremiumPath(pathname);
}

export function pageBackgroundForPath(pathname: string): string {
  return isPremiumPath(pathname) ? PREMIUM_PAGE_BG : STANDARD_PAGE_BG;
}

export function isCrossThemeSwitch(prev: string, next: string): boolean {
  return isPremiumPath(prev) !== isPremiumPath(next);
}

export function markSkipPremiumHeroEnter(): void {
  try {
    sessionStorage.setItem(SKIP_PREMIUM_HERO_ENTER_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function markSkipStandardHeroEnter(): void {
  try {
    sessionStorage.setItem(SKIP_STANDARD_HERO_ENTER_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function consumeSkipPremiumHeroEnter(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(SKIP_PREMIUM_HERO_ENTER_KEY) !== "1") return false;
    sessionStorage.removeItem(SKIP_PREMIUM_HERO_ENTER_KEY);
    return true;
  } catch {
    return false;
  }
}

export function consumeSkipStandardHeroEnter(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(SKIP_STANDARD_HERO_ENTER_KEY) !== "1") return false;
    sessionStorage.removeItem(SKIP_STANDARD_HERO_ENTER_KEY);
    return true;
  } catch {
    return false;
  }
}
