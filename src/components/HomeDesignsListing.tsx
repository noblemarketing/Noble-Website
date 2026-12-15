"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { ButtonLink } from "./Button";
import { type HomeDesign, homeDesignsListingCopy } from "@/lib/data";

type BedsFilter = "" | "3" | "4" | "5+";
type BathsFilter = "" | "2+" | "3+" | "4+";
type SqftFilter = "" | "under-2500" | "2500-3500" | "over-3500";
type StoriesFilter = "" | "1" | "2";

function matches(
  design: HomeDesign,
  beds: BedsFilter,
  baths: BathsFilter,
  sqft: SqftFilter,
  stories: StoriesFilter,
) {
  if (beds === "3" && design.beds !== 3) return false;
  if (beds === "4" && design.beds !== 4) return false;
  if (beds === "5+" && design.beds < 5) return false;

  if (baths === "2+" && design.baths < 2) return false;
  if (baths === "3+" && design.baths < 3) return false;
  if (baths === "4+" && design.baths < 4) return false;

  if (sqft === "under-2500" && design.sqft >= 2500) return false;
  if (sqft === "2500-3500" && (design.sqft < 2500 || design.sqft > 3500)) return false;
  if (sqft === "over-3500" && design.sqft <= 3500) return false;

  if (stories === "1" && design.stories != null && design.stories !== 1) return false;
  if (stories === "2" && design.stories != null && design.stories !== 2) return false;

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

function Select({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex min-w-[10rem] flex-1 flex-col gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
      {label}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 border border-border bg-background px-3 text-sm font-semibold normal-case tracking-normal text-foreground"
      >
        {children}
      </select>
    </label>
  );
}

export function HomeDesignsListing({ designs }: { designs: HomeDesign[] }) {
  const [open, setOpen] = useState(false);
  const [beds, setBeds] = useState<BedsFilter>("");
  const [baths, setBaths] = useState<BathsFilter>("");
  const [sqft, setSqft] = useState<SqftFilter>("");
  const [stories, setStories] = useState<StoriesFilter>("");
  const copy = homeDesignsListingCopy;
  const panelId = useId();

  const filtered = useMemo(
    () => designs.filter((design) => matches(design, beds, baths, sqft, stories)),
    [designs, beds, baths, sqft, stories],
  );

  const activeCount = [beds, baths, sqft, stories].filter(Boolean).length;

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
          Filter{activeCount > 0 ? ` (${activeCount})` : ""}
        </span>
        <span className="h-px min-w-8 flex-1 bg-gold" aria-hidden />
        <PlusMark open={open} />
      </button>

      {open ? (
        <div id={panelId} className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end">
          <Select id="filter-bedrooms" label={copy.filters.bedrooms} value={beds} onChange={(v) => setBeds(v as BedsFilter)}>
            <option value="">All</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5+">5+</option>
          </Select>
          <Select
            id="filter-bathrooms"
            label={copy.filters.bathrooms}
            value={baths}
            onChange={(v) => setBaths(v as BathsFilter)}
          >
            <option value="">All</option>
            <option value="2+">2+</option>
            <option value="3+">3+</option>
            <option value="4+">4+</option>
          </Select>
          <Select
            id="filter-sqft"
            label={copy.filters.sqft}
            value={sqft}
            onChange={(v) => setSqft(v as SqftFilter)}
          >
            <option value="">All</option>
            <option value="under-2500">Under 2,500</option>
            <option value="2500-3500">2,500–3,500</option>
            <option value="over-3500">Over 3,500</option>
          </Select>
          <Select
            id="filter-stories"
            label={copy.filters.stories}
            value={stories}
            onChange={(v) => setStories(v as StoriesFilter)}
          >
            <option value="">All</option>
            <option value="1">1</option>
            <option value="2">2</option>
          </Select>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="mt-14 max-w-xl text-lg text-foreground-muted">{copy.empty}</p>
      ) : (
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((design) => (
            <article key={design.slug} className="flex flex-col">
              <div className="relative aspect-[4/3]">
                <Image
                  src={design.photo.src}
                  alt={design.photo.alt}
                  fill
                  quality={90}
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <h2 className="mt-3 font-serif text-xl text-primary">{design.name}</h2>
              <p className="mt-1 text-sm text-foreground-muted">
                {design.beds} beds · {design.baths} baths · {design.sqft.toLocaleString()} sqft
              </p>
              <ButtonLink href={`/home-designs/${design.slug}/`} variant="secondary" className="mt-4 self-start">
                {copy.viewPlan}
              </ButtonLink>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
