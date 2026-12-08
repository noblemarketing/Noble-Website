"use client";

import { useState } from "react";
import type { Review } from "@/lib/data";

export function ReviewsRotator({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  if (!review) return null;

  return (
    <div className="mx-auto max-w-3xl text-center">
      <blockquote className="font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
        “{review.quote}”
      </blockquote>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-foreground-muted">
        {review.attribution}
      </p>
      <div className="mt-8 flex justify-center gap-2">
        {reviews.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show review ${i + 1}`}
            aria-current={i === index}
            className={`h-3 w-3 rounded-full ${i === index ? "bg-accent" : "bg-walnut/20"}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
