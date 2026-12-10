"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { rooms, type GalleryPhoto } from "@/lib/gallery";

const FULL_SLUG = "all";

function uniquePhotos(): GalleryPhoto[] {
  const seen = new Set<string>();
  const photos: GalleryPhoto[] = [];
  for (const room of rooms) {
    for (const photo of room.photos) {
      if (seen.has(photo.src)) continue;
      seen.add(photo.src);
      photos.push(photo);
    }
  }
  return photos;
}

export function PhotoGallery({ initialRoom }: { initialRoom?: string }) {
  const fullPhotos = useMemo(uniquePhotos, []);
  const initial =
    initialRoom === FULL_SLUG
      ? FULL_SLUG
      : (rooms.find((room) => room.slug === initialRoom)?.slug ?? null);
  const [openSlug, setOpenSlug] = useState<string | null>(initial);
  const [displayedSlug, setDisplayedSlug] = useState<string | null>(initial);

  const openRoom =
    displayedSlug === FULL_SLUG
      ? { slug: FULL_SLUG, label: "Full Gallery", photos: fullPhotos }
      : (rooms.find((room) => room.slug === displayedSlug) ?? null);

  useEffect(() => {
    if (openSlug) setDisplayedSlug(openSlug);
  }, [openSlug]);

  useEffect(() => {
    if (!openSlug) return;
    const node = document.getElementById("gallery-expanded");
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [openSlug]);

  function setGallery(slug: string | null) {
    setOpenSlug(slug);
    const url = slug ? `/gallery/?room=${slug}` : "/gallery/";
    window.history.replaceState(null, "", url);
  }

  function selectRoom(slug: string) {
    setGallery(openSlug === slug ? null : slug);
  }

  function openFullGallery() {
    setGallery(FULL_SLUG);
  }

  return (
    <section className="bg-linen py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-5 sm:gap-6">
          <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
          <div className="min-w-0 flex-1">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room) => {
                const selected = room.slug === openSlug;
                return (
                  <article key={room.slug} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => selectRoom(room.slug)}
                      aria-expanded={selected}
                      aria-controls="gallery-expanded"
                      className="w-full cursor-pointer focus-visible:outline-offset-4"
                    >
                      <span className="relative block aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={room.photo.src}
                          alt=""
                          fill
                          sizes="(max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </span>
                      <h3 className="mt-5 text-center font-serif text-lg uppercase tracking-[0.2em] text-primary sm:text-xl">
                        {room.label}
                      </h3>
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="mt-12 flex justify-center sm:mt-14">
              <Button
                aria-expanded={openSlug === FULL_SLUG}
                aria-controls="gallery-expanded"
                onClick={openFullGallery}
              >
                View Full Gallery
              </Button>
            </div>

            <CollapsibleSection open={Boolean(openSlug)} id="gallery-expanded">
              {openRoom ? (
                <div className="scroll-mt-28 border-t border-border pt-12 sm:pt-16">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <h2 className="font-serif text-3xl text-primary sm:text-4xl">{openRoom.label}</h2>
                    <button
                      type="button"
                      onClick={() => setGallery(null)}
                      className="draw-underline-host draw-underline-slow min-h-11 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-primary"
                    >
                      <span className="draw-underline">Close gallery</span>
                    </button>
                  </div>
                  <GalleryGrid photos={openRoom.photos} roomLabel={openRoom.label} />
                </div>
              ) : null}
            </CollapsibleSection>
          </div>
        </div>
      </div>
    </section>
  );
}
