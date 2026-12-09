"use client";

import { useState } from "react";
import type { Review } from "@/lib/data";

function splitAttribution(attribution: string) {
  const dash = attribution.split(" — ");
  if (dash.length >= 2) {
    return { name: dash[0].trim(), detail: dash.slice(1).join(" — ").trim() };
  }
  const comma = attribution.lastIndexOf(", ");
  if (comma > 0) {
    return { name: attribution.slice(0, comma).trim(), detail: attribution.slice(comma + 2).trim() };
  }
  return { name: attribution, detail: "" };
}

function initials(name: string) {
  const words = name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter((word) => word && !/^(and)$/i.test(word));
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function QuoteMark() {
  return (
    <svg
      className="absolute left-8 top-8 h-12 w-14 text-gold/40 sm:left-10 sm:top-10 sm:h-14 sm:w-16"
      viewBox="0 0 66 48"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 48V27.4C0 12.3 8.5 2.9 24 0l3.2 6.9C17.1 10.6 12.3 17.8 12.3 27.4H24V48H0zm38 0V27.4C38 12.3 46.5 2.9 62 0l3.2 6.9C55.1 10.6 50.3 17.8 50.3 27.4H62V48H38z" />
    </svg>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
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
  if (!reviews.length) return null;

  const prev = () => setIndex((current) => (current + reviews.length - 1) % reviews.length);
  const next = () => setIndex((current) => (current + 1) % reviews.length);
  const pair = [reviews[index], reviews[(index + 1) % reviews.length]];

  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl text-primary sm:text-[2.15rem]">Testimonials</h2>
            <span className="mt-3 block h-[2px] w-11 bg-gold" aria-hidden />
            <p className="mt-4 max-w-md text-sm text-foreground-muted">
              Don’t take our word for it. Hear it from our homeowners.
            </p>
          </div>
          {reviews.length > 1 ? (
            <div className="flex shrink-0 items-center gap-0.5 pt-1">
              <button
                type="button"
                onClick={prev}
                className="inline-flex h-10 w-10 items-center justify-center text-foreground-muted transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Previous testimonials"
              >
                <Arrow dir="left" />
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex h-10 w-10 items-center justify-center text-foreground-muted transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Next testimonials"
              >
                <Arrow dir="right" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {pair.map((review, slot) => {
            const { name, detail } = splitAttribution(review.attribution);
            return (
              <article
                key={`${review.attribution}-${slot}`}
                className={`relative flex min-h-[22rem] flex-col bg-surface px-8 pb-10 pt-24 sm:min-h-[24rem] sm:px-10 sm:pb-12 sm:pt-28 ${
                  slot === 1 ? "hidden sm:flex" : "flex"
                }`}
              >
                <QuoteMark />
                <blockquote className="relative z-[1] flex-1 text-[0.95rem] leading-[1.7] text-foreground sm:text-base">
                  {review.quote}
                </blockquote>
                <div className="relative z-[1] mt-8 flex items-center gap-3.5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold font-serif text-sm text-walnut"
                    aria-hidden
                  >
                    {initials(name)}
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">{name}</p>
                    {detail ? <p className="text-sm text-foreground-muted">{detail}</p> : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
