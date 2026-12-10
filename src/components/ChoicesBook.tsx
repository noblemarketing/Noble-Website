"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { choiceChapters, choicePhotos, type ChoicePhoto } from "@/lib/personal-choices";

function PageFace({ photo, side }: { photo: ChoicePhoto | undefined; side: "left" | "right" }) {
  return (
    <div
      className={`choices-page relative min-h-[18rem] flex-col bg-linen sm:min-h-[22rem] lg:min-h-[26rem] ${
        side === "left" ? "choices-page-left flex" : "choices-page-right hidden md:flex"
      }`}
    >
      <p className="px-4 pt-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold sm:px-5">
        {photo?.chapter ?? ""}
      </p>
      <div className="relative mx-3 mb-3 mt-2 flex-1 overflow-hidden bg-coconut sm:mx-4">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-coconut" />
        )}
      </div>
      <p className="px-4 pb-3 text-center font-serif text-sm text-primary sm:px-5 sm:text-base">
        {photo?.caption || "\u00a0"}
      </p>
    </div>
  );
}

export function ChoicesBook() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(2);
  const [turning, setTurning] = useState<"next" | "prev" | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const sync = () => setStep(media.matches ? 2 : 1);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const maxIndex = Math.max(0, choicePhotos.length - step);
  const left = choicePhotos[index];
  const right = step === 2 ? choicePhotos[index + 1] : undefined;
  const pageLabel =
    step === 2
      ? `${Math.floor(index / 2) + 1} / ${Math.ceil(choicePhotos.length / 2)}`
      : `${index + 1} / ${choicePhotos.length}`;

  const go = useCallback(
    (direction: "next" | "prev") => {
      if (turning) return;
      const nextIndex =
        direction === "next" ? Math.min(maxIndex, index + step) : Math.max(0, index - step);
      if (nextIndex === index) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setIndex(nextIndex);
        return;
      }
      setTurning(direction);
      window.setTimeout(() => {
        setIndex(nextIndex);
        setTurning(null);
      }, 520);
    },
    [index, maxIndex, step, turning],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") go("next");
      if (event.key === "ArrowLeft") go("prev");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  function jumpToChapter(slug: string) {
    const at = choicePhotos.findIndex((photo) => photo.chapterSlug === slug);
    if (at >= 0) setIndex(step === 2 ? at - (at % 2) : at);
  }

  const activeChapter = left?.chapterSlug;

  return (
    <section className="bg-evergreen py-16 text-on-dark sm:py-24" aria-labelledby="choices-book-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow text-gold">Personal choices</p>
        <h2
          id="choices-book-heading"
          className="mt-3 font-serif text-3xl text-on-dark sm:text-5xl"
        >
          Flip through the book
        </h2>
        <p className="mt-4 max-w-xl text-on-dark/90">
          Kitchens, baths, living rooms, and fireplaces from Pine Hill Building Co. homes. Turn the page the way
          you would a sample book in the studio.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {choiceChapters.map((chapter) => (
            <button
              key={chapter.slug}
              type="button"
              onClick={() => jumpToChapter(chapter.slug)}
              className={`border px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                activeChapter === chapter.slug
                  ? "border-gold bg-gold text-walnut"
                  : "border-on-dark/30 text-on-dark hover:border-gold hover:text-gold"
              }`}
            >
              {chapter.label}
            </button>
          ))}
        </div>

        <div className="choices-book-stage mt-10">
          <div
            className={`choices-book cursor-pointer ${turning ? `is-turning-${turning}` : ""}`}
            role="region"
            aria-label="Personal choices sample book"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              if (event.clientX - rect.left < rect.width / 2) go("prev");
              else go("next");
            }}
          >
            <div className="choices-spine" aria-hidden />
            <PageFace photo={left} side="left" />
            <PageFace photo={right} side="right" />
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 pb-16 md:pb-0">
          <button
            type="button"
            onClick={() => go("prev")}
            disabled={index === 0 || Boolean(turning)}
            className="btn btn-secondary-on-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">{pageLabel}</p>
          <button
            type="button"
            onClick={() => go("next")}
            disabled={index >= maxIndex || Boolean(turning)}
            className="btn btn-secondary-on-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next page
          </button>
        </div>
      </div>
    </section>
  );
}
