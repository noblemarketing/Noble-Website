"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { GalleryPhoto, GalleryRoom } from "@/lib/gallery";
import { Button } from "./Button";
import { CollapsibleSection } from "./CollapsibleSection";

type AlbumPhoto = GalleryPhoto & { roomLabel: string; roomSlug: string };

function buildAlbum(rooms: GalleryRoom[]): AlbumPhoto[] {
  return rooms.flatMap((room) =>
    room.photos.map((photo) => ({
      ...photo,
      roomLabel: room.label,
      roomSlug: room.slug,
    })),
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M15 5L8 12l7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

function photoPlace(photo: AlbumPhoto) {
  const caption = photo.caption.trim();
  const room = photo.roomLabel.trim();
  if (!caption) return room;
  if (caption.toLowerCase() === room.toLowerCase()) return room;
  if (caption.toLowerCase().includes(room.toLowerCase())) return caption;
  return `${room} · ${caption}`;
}

export function ListingGallery({ rooms }: { rooms: GalleryRoom[] }) {
  const album = useMemo(() => buildAlbum(rooms), [rooms]);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const open = Boolean(openSlug);
  const active = album[index] ?? null;

  const startForRoom = useCallback(
    (slug: string) => {
      const found = album.findIndex((photo) => photo.roomSlug === slug);
      return found === -1 ? 0 : found;
    },
    [album],
  );

  function selectRoom(slug: string) {
    if (openSlug === slug) {
      setOpenSlug(null);
      return;
    }
    setIndex(startForRoom(slug));
    setOpenSlug(slug);
  }

  const prev = useCallback(() => {
    setIndex((current) => (current + album.length - 1) % album.length);
  }, [album.length]);

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % album.length);
  }, [album.length]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenSlug(null);
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  useEffect(() => {
    if (!open) return;
    const node = document.getElementById("listing-gallery-expanded");
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);

  useEffect(() => {
    if (!open || !active) return;
    setOpenSlug(active.roomSlug);
  }, [index, open, active]);

  return (
    <section className="bg-linen py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-5 sm:gap-6">
          <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
          <div className="min-w-0 flex-1">
            <h2 className="font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">Gallery</h2>
            <p className="mt-3 max-w-xl text-foreground-muted">Browse the rooms of this home.</p>
            <div className="mt-10 grid gap-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((item) => {
                const selected = item.slug === openSlug;
                return (
                  <article key={item.slug} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => selectRoom(item.slug)}
                      aria-expanded={selected}
                      aria-controls="listing-gallery-expanded"
                      className="relative aspect-[4/3] w-full overflow-hidden focus-visible:outline-offset-4"
                    >
                      <Image
                        src={item.photo.src}
                        alt={item.photo.alt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </button>
                    <h3 className="mt-5 text-center font-serif text-lg uppercase tracking-[0.2em] text-primary sm:text-xl">
                      {item.label}
                    </h3>
                    <Button
                      className="mt-4"
                      aria-expanded={selected}
                      aria-controls="listing-gallery-expanded"
                      onClick={() => selectRoom(item.slug)}
                    >
                      {selected ? "Close Gallery" : "View Gallery"}
                    </Button>
                  </article>
                );
              })}
            </div>

            <CollapsibleSection open={open} id="listing-gallery-expanded">
              {active ? (
                <div className="scroll-mt-28 border-t border-border pt-12 sm:pt-16">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <h3 className="font-serif text-3xl text-primary sm:text-4xl">{active.roomLabel}</h3>
                    <button
                      type="button"
                      onClick={() => setOpenSlug(null)}
                      className="draw-underline-host draw-underline-slow min-h-11 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-primary"
                    >
                      <span className="draw-underline">Close gallery</span>
                    </button>
                  </div>

                  <div className="mt-8 flex items-center gap-2 sm:mt-10 sm:gap-4">
                    <button
                      type="button"
                      className="hidden min-h-11 min-w-11 shrink-0 text-primary hover:text-gold sm:inline-flex sm:items-center sm:justify-center"
                      onClick={prev}
                      aria-label="Previous photo"
                    >
                      <Chevron dir="left" />
                    </button>
                    <figure className="min-w-0 flex-1">
                      <div className="relative flex h-[min(58vh,32rem)] w-full items-center justify-center overflow-hidden bg-walnut/5">
                        <Image
                          src={active.src}
                          alt={active.alt}
                          width={active.width}
                          height={active.height}
                          className="max-h-full w-auto max-w-full object-contain"
                          sizes="(max-width: 1024px) 100vw, 80vw"
                          priority
                        />
                      </div>
                      <figcaption className="mt-4 text-center">
                        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold">
                          {photoPlace(active)}
                        </p>
                        <p className="mt-2 text-[0.65rem] uppercase tracking-[0.18em] text-foreground-muted">
                          {index + 1} of {album.length}
                        </p>
                      </figcaption>
                    </figure>
                    <button
                      type="button"
                      className="hidden min-h-11 min-w-11 shrink-0 text-primary hover:text-gold sm:inline-flex sm:items-center sm:justify-center"
                      onClick={next}
                      aria-label="Next photo"
                    >
                      <Chevron dir="right" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-6 sm:hidden">
                    <button
                      type="button"
                      className="min-h-11 min-w-11 text-primary"
                      onClick={prev}
                      aria-label="Previous photo"
                    >
                      <Chevron dir="left" />
                    </button>
                    <button
                      type="button"
                      className="min-h-11 min-w-11 text-primary"
                      onClick={next}
                      aria-label="Next photo"
                    >
                      <Chevron dir="right" />
                    </button>
                  </div>
                </div>
              ) : null}
            </CollapsibleSection>
          </div>
        </div>
      </div>
    </section>
  );
}
