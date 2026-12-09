"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { GalleryGrid } from "@/components/GalleryGrid";
import { rooms } from "@/lib/gallery";

export function PhotoGallery({ initialRoom }: { initialRoom?: string }) {
  const router = useRouter();
  const initial = rooms.find((room) => room.slug === initialRoom)?.slug ?? null;
  const [openSlug, setOpenSlug] = useState<string | null>(initial);
  const openRoom = rooms.find((room) => room.slug === openSlug) ?? null;

  useEffect(() => {
    if (!openSlug) return;
    const node = document.getElementById("gallery-expanded");
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [openSlug]);

  function selectRoom(slug: string) {
    const next = openSlug === slug ? null : slug;
    setOpenSlug(next);
    router.replace(next ? `/gallery/?room=${next}` : "/gallery/", { scroll: false });
  }

  return (
    <section className="bg-linen py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-5 sm:gap-6">
          <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
              Photo Gallery
            </h1>
            <div className="mt-10 grid gap-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room) => {
                const selected = room.slug === openSlug;
                return (
                  <article key={room.slug} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => selectRoom(room.slug)}
                      aria-expanded={selected}
                      aria-controls="gallery-expanded"
                      className="relative aspect-[4/3] w-full overflow-hidden focus-visible:outline-offset-4"
                    >
                      <Image
                        src={room.photo.src}
                        alt={room.photo.alt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 hover:scale-[1.03]"
                      />
                    </button>
                    <h3 className="mt-5 text-center font-serif text-lg uppercase tracking-[0.2em] text-primary sm:text-xl">
                      {room.label}
                    </h3>
                    <Button
                      className="mt-4"
                      aria-expanded={selected}
                      aria-controls="gallery-expanded"
                      onClick={() => selectRoom(room.slug)}
                    >
                      {selected ? "Close Gallery" : "View Gallery"}
                    </Button>
                  </article>
                );
              })}
            </div>

            {openRoom ? (
              <div id="gallery-expanded" className="scroll-mt-28 mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="font-serif text-3xl text-primary sm:text-4xl">{openRoom.label}</h2>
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
