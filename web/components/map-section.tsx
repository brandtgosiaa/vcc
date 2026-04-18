"use client";

import dynamic from "next/dynamic";

const LeafletMap = dynamic(
  () => import("./leaflet-map").then((m) => m.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[520px] w-full rounded-xl bg-muted animate-pulse flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Ładowanie mapy…</p>
      </div>
    ),
  }
);

export function MapSection() {
  return (
    <section id="mapa" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-wide uppercase mb-4">
            Nasza obecność
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance">
            Gdzie działamy w Polsce
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Kliknij na znacznik, aby zobaczyć szczegóły działalności w danym mieście.
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-sm p-4 lg:p-8">
          <LeafletMap />
        </div>
      </div>
    </section>
  );
}
