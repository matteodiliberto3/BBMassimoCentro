"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { Loader2 } from "lucide-react";

function MapSkeleton({ theme }: { theme: "light" | "dark" }) {
  const isDark = theme === "dark";

  return (
    <div
      role="status"
      className={
        isDark
          ? "flex h-[min(52vh,420px)] min-h-[280px] w-full items-center justify-center rounded-2xl border border-white/8 bg-[#141414] text-[#e8e4dc]/60"
          : "flex h-[min(52vh,420px)] min-h-[280px] w-full items-center justify-center rounded-2xl border border-dashed border-black/10 bg-[#FAFAFA] text-[#1A1A1A]/60"
      }
    >
      <Loader2 className="h-8 w-8 animate-spin" aria-hidden />
      <span className="sr-only">Caricamento mappa…</span>
    </div>
  );
}

type LeafletMapProps = {
  theme?: "light" | "dark";
};

export function LeafletMap({ theme = "light" }: LeafletMapProps) {
  const Inner = useMemo(
    () =>
      dynamic(
        () =>
          import("@/components/leaflet-map-inner").then((m) => m.LeafletMapInner),
        {
          ssr: false,
          loading: () => <MapSkeleton theme={theme} />,
        },
      ),
    [theme],
  );

  const isDark = theme === "dark";

  return (
    <div
      className={
        isDark
          ? "h-[min(52vh,420px)] min-h-[280px] w-full overflow-hidden rounded-2xl border border-white/8 shadow-none"
          : "h-[min(52vh,420px)] min-h-[280px] w-full overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm"
      }
    >
      <Inner />
    </div>
  );
}
