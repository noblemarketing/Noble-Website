"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GalleryPhoto } from "@/lib/gallery";

export function GalleryGrid({
  photos,
  roomLabel,
}: {
  photos: GalleryPhoto[];
  roomLabel: string;
}) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => {
    setIndex((current) =>
      current === null ? current : (current + photos.length - 1) % photos.length,
    );
  }, [photos.length]);
  const next = useCallback(() => {
    setIndex((current) => (current === null ? current : (current + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (index === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, close, prev, next]);

  const active = index === null ? null : photos[index];

  return (
    <>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3">
        {photos.map((photo, photoIndex) => (
          <li key={`${photo.src}-${photoIndex}`}>
            <button
              type="button"
              onClick={() => setIndex(photoIndex)}
              className="group relative block aspect-[3/2] w-full overflow-hidden focus-visible:outline-offset-4"
              aria-label={
                photo.caption
                  ? `View ${photo.caption}`
                  : `View ${roomLabel} photo ${photoIndex + 1}`
              }
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              {photo.caption ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-walnut/70 px-3 py-2.5 text-left text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-on-dark opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  {photo.caption}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      {active ? (
        <div
          className="fixed inset-0 z-[210] flex flex-col bg-walnut"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 min-h-11 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-on-dark hover:text-gold"
            onClick={close}
          >
            Close
          </button>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-4 py-16 sm:gap-4 sm:px-8">
            <button
              type="button"
              className="hidden min-h-11 min-w-11 shrink-0 text-on-dark hover:text-gold sm:inline-flex sm:items-center sm:justify-center"
              onClick={(event) => {
                event.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
            >
              <Chevron dir="left" />
            </button>
            <div
              className="relative flex max-h-[80vh] max-w-5xl flex-1 items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[80vh] w-auto max-w-full object-contain"
                sizes="90vw"
                priority
              />
            </div>
            <button
              type="button"
              className="hidden min-h-11 min-w-11 shrink-0 text-on-dark hover:text-gold sm:inline-flex sm:items-center sm:justify-center"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next photo"
            >
              <Chevron dir="right" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-6 px-4 pb-6 sm:hidden">
            <button
              type="button"
              className="min-h-11 min-w-11 text-on-dark"
              onClick={(event) => {
                event.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              className="min-h-11 min-w-11 text-on-dark"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next photo"
            >
              <Chevron dir="right" />
            </button>
          </div>
          {active.caption ? (
            <p className="px-4 pb-8 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-on-dark">
              {active.caption}
            </p>
          ) : null}
        </div>
      ) : null}
    </>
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
