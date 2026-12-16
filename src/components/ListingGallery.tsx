"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { usePresence } from "@/components/CollapsibleSection";
import { StatusBadge } from "@/components/StatusBadge";
import type { HomeStatus } from "@/lib/data";
import type { GalleryPhoto } from "@/lib/gallery";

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

function PhotosIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ListingGallery({
  photos,
  status,
}: {
  photos: GalleryPhoto[];
  status?: HomeStatus;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [shownIndex, setShownIndex] = useState<number | null>(null);
  const lightbox = usePresence(index !== null);
  const preview = photos.slice(0, Math.min(5, photos.length));
  const heroOnly = preview.length === 1;
  const active = shownIndex === null ? null : photos[shownIndex];

  useEffect(() => {
    if (index !== null) setShownIndex(index);
  }, [index]);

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

  if (!photos.length) return null;

  return (
    <>
      <section className="bg-linen px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div
            className={`grid grid-cols-2 gap-1.5 md:grid-cols-4 ${
              heroOnly ? "" : "md:grid-rows-2 md:h-[min(32rem,58vh)]"
            }`}
          >
            {preview.map((photo, photoIndex) => {
              const isHero = photoIndex === 0;
              const isLast = photoIndex === preview.length - 1;
              return (
                <button
                  key={`${photo.src}-${photoIndex}`}
                  type="button"
                  onClick={() => setIndex(photoIndex)}
                  className={`relative overflow-hidden rounded-lg focus-visible:outline-offset-4 ${
                    isHero
                      ? heroOnly
                        ? "col-span-2 aspect-[16/10] md:col-span-4"
                        : "col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full"
                      : "hidden aspect-auto md:block"
                  }`}
                  aria-label={photo.caption ? `View ${photo.caption}` : `View photo ${photoIndex + 1}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={isHero}
                    quality={90}
                    sizes={isHero ? "(max-width: 768px) 100vw, 70vw" : "(max-width: 768px) 50vw, 40vw"}
                    className="object-cover"
                  />
                  {isHero && status ? (
                    <StatusBadge status={status} className="absolute left-3 top-3 rounded-full" />
                  ) : null}
                  {photos.length > 1 && isHero ? (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-linen px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-walnut shadow-[0_8px_24px_rgba(26,22,20,0.22)] md:hidden">
                      <PhotosIcon />
                      See all {photos.length} photos
                    </span>
                  ) : null}
                  {photos.length > 1 && isLast && !isHero ? (
                    <span className="absolute bottom-3 right-3 hidden items-center gap-2 rounded-full bg-linen px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-walnut shadow-[0_8px_24px_rgba(26,22,20,0.22)] md:inline-flex">
                      <PhotosIcon />
                      See all {photos.length} photos
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {lightbox.mounted && active ? (
        <div
          className={`fixed inset-0 z-[210] flex flex-col bg-walnut transition-opacity duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            lightbox.visible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={close}
        >
          <button
            type="button"
            className="draw-underline-host draw-underline-slow absolute right-4 top-4 z-10 min-h-11 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-on-dark hover:text-gold"
            onClick={close}
          >
            <span className="draw-underline">Close</span>
          </button>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-4 py-16 sm:gap-4 sm:px-8">
            {photos.length > 1 ? (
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
            ) : null}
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
                sizes="100vw"
                quality={90}
                priority
              />
            </div>
            {photos.length > 1 ? (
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
            ) : null}
          </div>
          {photos.length > 1 ? (
            <div className="flex items-center justify-center gap-6 px-4 pb-4 sm:hidden">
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
          ) : null}
          <p className="px-4 pb-8 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-on-dark">
            {active.caption ? `${active.caption} · ` : ""}
            {(shownIndex ?? 0) + 1} of {photos.length}
          </p>
        </div>
      ) : null}
    </>
  );
}
