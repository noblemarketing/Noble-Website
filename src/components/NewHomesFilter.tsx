"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  type Home,
  communities,
  formatPrice,
  garageCars,
  homeHoverPhoto,
  homeLayoutFeatures,
} from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

type FilterId =
  | "first-floor-bedroom"
  | "2-car"
  | "3-car"
  | "open-house"
  | "beds-5"
  | "under-1m"
  | `city:${string}`
  | `community:${string}`;

const LAYOUT: { id: FilterId; label: string }[] = [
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

  if (selected.has("first-floor-bedroom") && !layout.includes("first-floor-bedroom")) {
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

  const communitySlugs = [...selected]
    .filter((id): id is `community:${string}` => id.startsWith("community:"))
    .map((id) => id.slice("community:".length));
  if (
    communitySlugs.length > 0 &&
    (!home.communitySlug || !communitySlugs.includes(home.communitySlug))
  ) {
    return false;
  }

  return true;
}

function PlusMark({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-2.5 w-2.5 shrink-0 transition-transform duration-300 ease-out ${open ? "rotate-45" : ""}`}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
    >
      <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.15" strokeLinecap="square" />
    </svg>
  );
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
    <label className="group flex min-h-9 cursor-pointer items-center gap-2.5">
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={() => onToggle(id)}
      />
      <span
        aria-hidden
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center border transition-colors duration-200 ${
          checked
            ? "border-gold bg-gold"
            : "border-walnut/25 bg-transparent group-hover:border-gold peer-focus-visible:ring-2 peer-focus-visible:ring-ring"
        }`}
      >
        {checked ? (
          <svg className="h-2 w-2.5 text-walnut" viewBox="0 0 10 8" fill="none">
            <path d="M1 4.2 3.6 6.8 9 1.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
          </svg>
        ) : null}
      </span>
      <span
        className={`text-[0.8rem] tracking-[0.02em] transition-colors duration-200 ${
          checked ? "text-foreground" : "text-foreground-muted group-hover:text-foreground"
        }`}
      >
        {label}
      </span>
    </label>
  );
}

export function NewHomesFilter({
  homes,
  initialCommunity,
}: {
  homes: Home[];
  initialCommunity?: string;
}) {
  const [open, setOpen] = useState(Boolean(initialCommunity));
  const [selected, setSelected] = useState<Set<FilterId>>(
    () => new Set(initialCommunity ? [`community:${initialCommunity}` as FilterId] : []),
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const panelId = useId();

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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <button
        type="button"
        className="flex w-full min-h-11 items-center gap-4 text-foreground"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em]">
          Filter{count > 0 ? ` (${count})` : ""}
        </span>
        <span className="h-px min-w-8 flex-1 bg-gold" aria-hidden />
        <PlusMark open={open} />
      </button>
        {open ? (
          <div id={panelId} className="mt-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12">
              <fieldset>
                <legend className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  Layout
                </legend>
                <div className="mt-4 flex flex-col gap-0.5">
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
                <legend className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  Garage
                </legend>
                <div className="mt-4 flex flex-col gap-0.5">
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
                <legend className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  Community
                </legend>
                <div className="mt-4 flex flex-col gap-0.5">
                  {communities.map((community) => {
                    const id = `community:${community.slug}` as const;
                    return (
                      <FilterCheck
                        key={id}
                        id={id}
                        label={community.navLabel ?? community.name}
                        checked={selected.has(id)}
                        onToggle={toggle}
                      />
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  Location
                </legend>
                <div className="mt-4 flex flex-col gap-0.5">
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
                <legend className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold">
                  More
                </legend>
                <div className="mt-4 flex flex-col gap-0.5">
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
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-walnut/10 pt-5">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-foreground-muted">
                {filtered.length} {filtered.length === 1 ? "home" : "homes"}
              </p>
              {count > 0 ? (
                <button
                  type="button"
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-primary"
                  onClick={() => setSelected(new Set())}
                >
                  Clear
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((home) => {
          const hover = homeHoverPhoto(home);
          const showHover = Boolean(hover && hoveredSlug === home.slug);
          return (
          <Link
            key={home.slug}
            href={`/homes/${home.slug}/`}
            className="group block border border-border"
            onMouseEnter={() => setHoveredSlug(home.slug)}
            onMouseLeave={() => setHoveredSlug(null)}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={home.photo.src}
                alt={home.photo.alt}
                fill
                className={`object-cover transition-opacity duration-500 ${showHover ? "opacity-0" : "opacity-100"}`}
                sizes="33vw"
              />
              {hover ? (
                <Image
                  src={hover.src}
                  alt={hover.alt}
                  fill
                  className={`object-cover transition-opacity duration-500 ${showHover ? "opacity-100" : "opacity-0"}`}
                  sizes="33vw"
                />
              ) : null}
              <StatusBadge status={home.status} />
            </div>
            <div className="p-4">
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
          );
        })}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-8 text-foreground-muted">No homes match these filters. Try clearing one or two.</p>
      ) : null}
    </div>
  );
}
