"use client";

import { useEffect, useRef, useState } from "react";
import { PortableBody } from "@/components/PortableBody";
import type { ProcessStep } from "@/lib/our-process";

const FADE_MS = 400;

function pad(n: number) {
  return String(n).padStart(2, "0");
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

export function ProcessSteps({ heading, steps }: { heading: string; steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!steps.length) return null;

  const go = (nextIndex: number) => {
    const wrapped = (nextIndex + steps.length) % steps.length;
    if (!shown || wrapped === active) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShown(false);
    timer.current = setTimeout(() => {
      setActive(wrapped);
      setShown(true);
    }, reduced ? 0 : FADE_MS);
  };

  const current = steps[active] ?? steps[0];

  return (
    <section className="bg-background py-16 sm:py-24 lg:py-28" aria-labelledby="process-steps-heading">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-10 lg:px-10">
        <h2
          id="process-steps-heading"
          className="scroll-mt-28 font-serif text-3xl text-primary sm:text-4xl lg:col-start-1 lg:row-start-1"
        >
          {heading}
        </h2>
        <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2" role="tablist" aria-label={heading}>
            {steps.map((step, index) => {
              const selected = index === active;
              return (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="process-panel"
                  id={`process-tab-${index}`}
                  onClick={() => go(index)}
                  className={`flex w-full items-baseline gap-3 border-b border-walnut/20 py-4 text-left text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-[0.72rem] ${
                    selected ? "text-primary" : "text-foreground-muted hover:text-primary"
                  }`}
                >
                  <span className="shrink-0 tabular-nums text-gold">
                    {pad(step.stepNumber)} //
                  </span>
                  <span>{step.navLabel}</span>
                </button>
              );
            })}
        </div>

        <div
          id="process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${active}`}
          className={`order-2 min-h-[12rem] transition-opacity duration-500 ease-in-out motion-reduce:transition-none lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 ${
            shown ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold sm:text-[0.75rem]">
              {pad(current.stepNumber)} //
            </p>
            {steps.length > 1 ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => go(active - 1)}
                  className="inline-flex h-10 w-10 items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Previous step"
                >
                  <Arrow dir="left" />
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1)}
                  className="inline-flex h-10 w-10 items-center justify-center text-gold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Next step"
                >
                  <Arrow dir="right" />
                </button>
              </div>
            ) : null}
          </div>
          <h3 className="mt-6 font-serif text-3xl text-primary sm:text-4xl">{current.title}</h3>
          <PortableBody
            value={current.body}
            className="mt-5 max-w-xl text-sm leading-relaxed text-foreground-muted sm:text-base"
          />
        </div>
      </div>
    </section>
  );
}
