"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryRoom } from "@/lib/gallery";
import { Button } from "./Button";
import { GalleryGrid } from "./GalleryGrid";

export function ListingGallery({ rooms }: { rooms: GalleryRoom[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const openRoom = rooms.find((room) => room.slug === openSlug) ?? null;

  function selectRoom(slug: string) {
    setOpenSlug((current) => (current === slug ? null : slug));
  }

  return (
    <section className="bg-linen py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-5 sm:gap-6">
          <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
          <div className="min-w-0 flex-1">
            <h2 className="font-serif text-3xl text-primary sm:text-4xl">Gallery</h2>
            <p className="mt-3 max-w-xl text-foreground-muted">
              Browse the rooms of this home.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition duration-500 hover:scale-[1.03]"
                      />
                    </button>
                    <h3 className="mt-4 text-center font-serif text-base uppercase tracking-[0.18em] text-primary sm:text-lg">
                      {item.label}
                    </h3>
                    <Button
                      className="mt-3"
                      aria-expanded={selected}
                      aria-controls="listing-gallery-expanded"
                      onClick={() => selectRoom(item.slug)}
                    >
                      {selected ? "Close" : "View"}
                    </Button>
                  </article>
                );
              })}
            </div>

            {openRoom ? (
              <div
                id="listing-gallery-expanded"
                className="scroll-mt-28 mt-12 border-t border-border pt-10 sm:mt-16 sm:pt-14"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h3 className="font-serif text-2xl text-primary sm:text-3xl">{openRoom.label}</h3>
                  <button
                    type="button"
                    onClick={() => selectRoom(openRoom.slug)}
                    className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground-muted hover:text-primary"
                  >
                    Close gallery
                  </button>
                </div>
                <GalleryGrid photos={openRoom.photos} roomLabel={openRoom.label} />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
