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

function fadeClass(active: boolean) {
  return `transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
    active ? "opacity-100" : "pointer-events-none opacity-0"
  }`;
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="h-[1.5625rem] w-[1.5625rem]" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Testimonials({ reviews }: { reviews: Review[] }) {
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
  const review = reviews[index];
  const { name, detail } = splitAttribution(review.attribution);

  return (
    <section className="relative overflow-hidden bg-linen py-[3.125rem] sm:py-[3.75rem] lg:py-[4.375rem]">
      <PlanWatermark
        src="/images/about/office-sketch.png"
        size="section"
        align="center"
        className="inset-0"
        imageClassName="origin-center scale-[1.35] !opacity-15 sm:scale-90"
      />
      <div className="relative z-10 mx-auto max-w-[60rem] px-6 text-center sm:px-8">
        <h2 className="text-[0.875rem] font-semibold uppercase tracking-[0.35em] text-gold sm:text-[0.9375rem]">
          Testimonials
        </h2>
        <div className="mt-5 sm:mt-[1.5625rem]">
          <figure className={`${fadeClass(shown)} flex flex-col`}>
            <blockquote className="font-serif text-[1.5625rem] leading-relaxed text-walnut sm:text-[1.875rem] lg:text-[2.1875rem] lg:leading-snug">
              {review.quote}
            </blockquote>
            <figcaption className="mt-5 text-[0.8125rem] font-semibold uppercase tracking-[0.28em] text-gold sm:mt-[1.5625rem] sm:text-[0.875rem]">
              {name}
              {detail ? ` — ${detail}` : ""}
            </figcaption>
          </figure>
        </div>
        {reviews.length > 1 ? (
          <div className="mt-[1.5625rem] flex items-center justify-center gap-1">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-[3.125rem] w-[3.125rem] items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Previous testimonial"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-[3.125rem] w-[3.125rem] items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
