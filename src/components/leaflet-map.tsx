"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const Inner = dynamic(
  () =>
    import("@/components/leaflet-map-inner").then((m) => m.LeafletMapInner),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[min(52vh,420px)] min-h-[280px] w-full items-center justify-center rounded-2xl border border-dashed border-black/10 bg-[#FAFAFA] text-[#1A1A1A]/60">
        <Loader2 className="h-8 w-8 animate-spin" aria-hidden />
        <span className="sr-only">Caricamento mappa…</span>
      </div>
    ),
  },
);

export function LeafletMap() {
  return (
    <div className="h-[min(52vh,420px)] min-h-[280px] w-full overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
      <Inner />
    </div>
  );
}
