"use client";

import { useState } from "react";
import { PlanWatermark } from "@/components/PlanWatermark";
import { planWatermarks, type Review } from "@/lib/data";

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

  return (
    <section className="relative overflow-hidden bg-linen py-20 sm:py-28 lg:py-32">
      <PlanWatermark
        src={planWatermarks.front}
        size="section"
        align="center"
        className="inset-0"
        imageClassName="!opacity-[0.13] scale-[1.15]"
      />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center sm:px-8">
        <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-gold sm:text-[0.75rem]">
          Testimonials
        </h2>
        <div className="mt-8 grid sm:mt-10">
          {reviews.map((review, i) => (
            <blockquote
              key={review.attribution}
              className={`col-start-1 row-start-1 ${i === index ? "" : "invisible"}`}
              aria-hidden={i !== index}
            >
              <p className="font-serif text-xl leading-relaxed text-primary sm:text-2xl lg:text-[1.75rem] lg:leading-snug">
                {review.quote}
              </p>
            </blockquote>
          ))}
        </div>
        <div className="mt-8 grid sm:mt-10">
          {reviews.map((review, i) => {
            const { name, detail } = splitAttribution(review.attribution);
            return (
              <p
                key={review.attribution}
                className={`col-start-1 row-start-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[0.7rem] ${
                  i === index ? "" : "invisible"
                }`}
                aria-hidden={i !== index}
              >
                {name}
                {detail ? ` — ${detail}` : ""}
              </p>
            );
          })}
        </div>
        {reviews.length > 1 ? (
          <div className="mt-8 flex items-center justify-center gap-1">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-10 w-10 items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Previous testimonial"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-10 w-10 items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
