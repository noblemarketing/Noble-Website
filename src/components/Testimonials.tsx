"use client";

import { useEffect, useRef, useState } from "react";
import { PlanWatermark } from "@/components/PlanWatermark";
import type { Review } from "@/lib/data";

const FADE_MS = 500;

function hasMultipleNames(name: string) {
  return /(?:^|\s)(?:and|&)(?:\s|$)/i.test(name);
}

function splitAttribution(attribution: string) {
  const dash = attribution.split(" — ");
  let name = attribution;
  let detail = "";
  if (dash.length >= 2) {
    name = dash[0].trim();
    detail = dash.slice(1).join(" — ").trim();
  } else {
    const comma = attribution.lastIndexOf(", ");
    if (comma > 0) {
      name = attribution.slice(0, comma).trim();
      detail = attribution.slice(comma + 2).trim();
    }
  }
  if (/^google review$/i.test(detail)) {
    detail = hasMultipleNames(name) ? "homeowners" : "homeowner";
  } else if (detail && /^homeowners?$/i.test(detail) && hasMultipleNames(name)) {
    detail = "homeowners";
  }
  return { name, detail };
}

function isHiddenReview(review: Review) {
  return (
    /dave\s+beiler/i.test(review.attribution) ||
    /great houses,\s*highly professional staff!?/i.test(review.quote)
  );
}

function fadeClass(active: boolean) {
  return `transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
    active ? "opacity-100" : "pointer-events-none opacity-0"
  }`;
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="h-7 w-7 sm:h-[1.5625rem] sm:w-[1.5625rem]" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Testimonials({
  reviews: incoming,
  size = "default",
}: {
  reviews: Review[];
  size?: "default" | "page";
}) {
  const reviews = incoming.filter((review) => !isHiddenReview(review));
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!reviews.length) return null;

  const go = (nextIndex: number) => {
    if (!shown || nextIndex === index) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShown(false);
    timer.current = setTimeout(() => {
      setIndex(nextIndex);
      setShown(true);
    }, reduced ? 0 : FADE_MS);
  };

  const prev = () => go((index + reviews.length - 1) % reviews.length);
  const next = () => go((index + 1) % reviews.length);

  return (
    <section
      className={
        size === "page"
          ? "relative flex min-h-[36rem] items-center justify-center overflow-hidden bg-linen px-4 py-20 sm:px-8 sm:py-24 lg:py-28"
          : "relative flex items-center justify-center overflow-hidden bg-linen px-4 pb-16 pt-[5.5rem] sm:px-8 sm:py-[5rem] lg:py-[5.625rem]"
      }
    >
      <PlanWatermark
        src="/images/about/office-sketch.png"
        size="section"
        align="center"
        className={
          size === "page"
            ? "left-1/2 top-1/2 h-[22rem] w-[175%] -translate-x-1/2 -translate-y-1/2 sm:h-[32rem] sm:w-[min(90rem,100%)] lg:h-[36rem]"
            : "left-1/2 top-[58%] h-[16.5rem] w-[175%] -translate-x-1/2 -translate-y-1/2 sm:top-1/2 sm:h-[28rem] sm:w-[min(90rem,100%)] lg:h-[32rem]"
        }
        imageClassName="origin-center !opacity-[0.2] sm:!opacity-15"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[60rem] flex-col items-center text-center">
        <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.35em] text-gold sm:text-[0.8125rem]">
          Testimonials
        </h2>
        <div className="relative mt-4 w-full sm:mt-6" aria-live="polite">
          {reviews.map((review, i) => {
            const { name, detail } = splitAttribution(review.attribution);
            const current = i === index;
            const active = shown && current;
            return (
              <figure
                key={review.attribution}
                className={`${fadeClass(active)} ${
                  current ? "relative" : "absolute inset-x-0 top-0"
                } flex flex-col items-center text-center`}
                aria-hidden={!active}
              >
                <blockquote className="w-full text-center font-serif text-[1.75rem] leading-snug text-walnut sm:text-[2rem] lg:text-[2.25rem] lg:leading-snug">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-4 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold sm:mt-6 sm:text-[0.8125rem] sm:tracking-[0.28em]">
                  {name}
                  {detail ? ` — ${detail}` : ""}
                </figcaption>
              </figure>
            );
          })}
        </div>
        {reviews.length > 1 ? (
          <div className="mt-5 flex items-center justify-center gap-3 sm:mt-6 sm:gap-1">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-12 w-12 items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-[3.125rem] sm:w-[3.125rem]"
              aria-label="Previous testimonial"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-12 w-12 items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-[3.125rem] sm:w-[3.125rem]"
              aria-label="Next testimonial"
            >
              <Arrow dir="right" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
