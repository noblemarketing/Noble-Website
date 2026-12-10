"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/Button";
import { communities } from "@/lib/data";

type CommunitiesMapProps = {
  ctaHref: string;
  ctaLabel: string;
};

export function CommunitiesMap({ ctaHref, ctaLabel }: CommunitiesMapProps) {
  const mapEl = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = mapEl.current;
    if (!node) return;

    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    void (async () => {
      const leaflet = await import("leaflet");
      const L = leaflet.default;
      if (cancelled || !mapEl.current) return;

      map = L.map(mapEl.current, {
        scrollWheelZoom: false,
        attributionControl: true,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        subdomains: "abc",
        maxZoom: 19,
      }).addTo(map);

      const bounds = L.latLngBounds([]);
      for (const community of communities) {
        const { lat, lng } = community.map;
        const label = community.navLabel ?? community.name;
        const marker = L.circleMarker([lat, lng], {
          radius: 10,
          color: "#f8f6f1",
          weight: 2,
          fillColor: "#b79963",
          fillOpacity: 1,
        });
        marker.bindTooltip(label, {
          direction: "top",
          offset: [0, -12],
          opacity: 0.95,
        });
        marker.bindPopup(
          `<a class="phbc-map-popup-link" href="/communities/${community.slug}/">${label}</a><span class="phbc-map-popup-place">${community.location}</span>`,
        );
        marker.addTo(map);
        bounds.extend([lat, lng]);
      }

      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 10 });
      }

      requestAnimationFrame(() => {
        map?.invalidateSize();
      });
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <section className="on-dark bg-evergreen text-on-dark" aria-labelledby="communities-map-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="overflow-hidden bg-evergreen shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-linen)_12%,transparent)]">
          <div
            ref={mapEl}
            className="phbc-communities-map h-[22rem] w-full sm:h-[26rem] lg:h-[28rem]"
            role="region"
            aria-label="Map of Pine Hill Building Co. communities across Central Pennsylvania"
          />
        </div>
        <div className="max-w-xl pb-16 lg:py-4 lg:pb-4">
          <h2
            id="communities-map-heading"
            className="font-serif text-4xl leading-tight text-on-dark sm:text-5xl lg:text-[3.35rem]"
          >
            Find Us on the Map
          </h2>
          <p className="mt-5 text-lg text-gold">
            Six neighborhoods across Lancaster, Lebanon, and Cumberland County.
          </p>
          <p className="mt-5 text-on-dark/90">
            Each gold marker is a Pine Hill Building Co. community — Lititz, Lancaster, Lebanon, and
            Mechanicsburg. Open a pin to see that neighborhood and the homes there now.
          </p>
          <ButtonLink href={ctaHref} variant="secondaryOnDark" className="mt-8">
            {ctaLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
