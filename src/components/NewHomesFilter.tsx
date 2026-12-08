"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import {
  type Home,
  formatPrice,
  garageCars,
  homeLayoutFeatures,
  statusLabel,
} from "@/lib/data";

type FilterId =
  | "first-floor-living"
  | "first-floor-bedroom"
  | "2-car"
  | "3-car"
  | "open-house"
  | "beds-5"
  | "under-1m"
  | `city:${string}`;

const LAYOUT: { id: FilterId; label: string }[] = [
  { id: "first-floor-living", label: "First-floor living" },
  { id: "first-floor-bedroom", label: "First-floor bedroom" },
];

const GARAGE: { id: FilterId; label: string }[] = [
  { id: "2-car", label: "2-car garage" },
  { id: "3-car", label: "3-car garage" },
];

const MORE: { id: FilterId; label: string }[] = [
  { id: "open-house", label: "Open house" },
  { id: "beds-5", label: "5+ bedrooms" },
  { id: "under-1m", label: "Under $1M" },
];

function matches(home: Home, selected: Set<FilterId>) {
  if (selected.size === 0) return true;
  const layout = homeLayoutFeatures[home.slug] ?? [];
  const cars = garageCars(home);

  const layoutSelected = LAYOUT.filter((item) => selected.has(item.id)).map((item) => item.id);
  if (layoutSelected.includes("first-floor-living") && !layout.includes("first-floor-living")) {
    return false;
  }
  if (layoutSelected.includes("first-floor-bedroom") && !layout.includes("first-floor-bedroom")) {
    return false;
  }

  const garageSelected = GARAGE.filter((item) => selected.has(item.id)).map((item) => item.id);
  if (garageSelected.length > 0) {
    const ok =
      (garageSelected.includes("2-car") && cars === 2) ||
      (garageSelected.includes("3-car") && cars === 3);
    if (!ok) return false;
  }

  if (selected.has("open-house") && !home.openHouse) return false;
  if (selected.has("beds-5") && home.beds < 5) return false;
  if (selected.has("under-1m") && home.price >= 1000000) return false;

  const cities = [...selected]
    .filter((id): id is `city:${string}` => id.startsWith("city:"))
    .map((id) => id.slice(5));
  if (cities.length > 0 && !cities.includes(home.city)) return false;

  return true;
}

function FilterCheck({
  id,
  label,
  checked,
  onToggle,
}: {
  id: FilterId;
  label: string;
  checked: boolean;
  onToggle: (id: FilterId) => void;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
      <input
        type="checkbox"
        className="h-4 w-4 accent-evergreen"
        checked={checked}
        onChange={() => onToggle(id)}
      />
      {label}
    </label>
  );
}

export function NewHomesFilter({ homes }: { homes: Home[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Set<FilterId>>(new Set());

  const cities = useMemo(
    () => [...new Set(homes.map((home) => home.city))].sort(),
    [homes],
  );

  const filtered = useMemo(
    () => homes.filter((home) => matches(home, selected)),
    [homes, selected],
  );

  const toggle = (id: FilterId) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const count = selected.size;

  return (
    <>
      <div className="mt-8">
        <Button
          type="button"
          variant={open || count > 0 ? "primary" : "secondary"}
          aria-expanded={open}
          aria-controls="homes-filter-panel"
          onClick={() => setOpen((value) => !value)}
        >
          Filter{count > 0 ? ` (${count})` : ""}
        </Button>
        {open ? (
          <div
            id="homes-filter-panel"
            className="mt-4 border border-border bg-linen p-6 shadow-[0_12px_32px_color-mix(in_srgb,var(--color-walnut)_12%,transparent)]"
          >
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <fieldset>
                <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                  Layout
                </legend>
                <div className="mt-3 flex flex-col gap-1">
                  {LAYOUT.map((item) => (
                    <FilterCheck
                      key={item.id}
                      id={item.id}
                      label={item.label}
                      checked={selected.has(item.id)}
                      onToggle={toggle}
                    />
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                  Garage
                </legend>
                <div className="mt-3 flex flex-col gap-1">
                  {GARAGE.map((item) => (
                    <FilterCheck
                      key={item.id}
                      id={item.id}
                      label={item.label}
                      checked={selected.has(item.id)}
                      onToggle={toggle}
                    />
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                  Location
                </legend>
                <div className="mt-3 flex flex-col gap-1">
                  {cities.map((city) => {
                    const id = `city:${city}` as const;
                    return (
                      <FilterCheck
                        key={id}
                        id={id}
                        label={city}
                        checked={selected.has(id)}
                        onToggle={toggle}
                      />
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                  More
                </legend>
                <div className="mt-3 flex flex-col gap-1">
                  {MORE.map((item) => (
                    <FilterCheck
                      key={item.id}
                      id={item.id}
                      label={item.label}
                      checked={selected.has(item.id)}
                      onToggle={toggle}
                    />
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <p className="text-sm text-foreground-muted">
                {filtered.length} {filtered.length === 1 ? "home" : "homes"}
              </p>
              {count > 0 ? (
                <button
                  type="button"
                  className="text-sm font-semibold text-primary underline decoration-transparent underline-offset-4 transition-colors hover:decoration-primary"
                  onClick={() => setSelected(new Set())}
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((home) => (
          <Link key={home.slug} href={`/homes/${home.slug}/`} className="block border border-border">
            <div className="relative aspect-[4/3]">
              <Image src={home.photo.src} alt={home.photo.alt} fill className="object-cover" sizes="33vw" />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{statusLabel(home.status)}</p>
              <h2 className="font-serif text-2xl">{home.address}</h2>
              <p className="text-sm text-foreground-muted">
                {home.city}, {home.state}
              </p>
              <p className="mt-1">{formatPrice(home.price)}</p>
              <p className="mt-1 text-sm text-foreground-muted">
                {home.beds} beds · {home.baths} baths
                {home.garage ? ` · ${home.garage}` : ""}
              </p>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-8 text-foreground-muted">No homes match these filters. Try clearing one or two.</p>
      ) : null}
    </>
  );
}
