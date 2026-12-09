"use client";

import Image from "next/image";
import { useState } from "react";
import { PortableBody } from "@/components/PortableBody";
import { roomBySlug } from "@/lib/gallery";
import type { ProcessPhoto, ProcessStep } from "@/lib/our-process";

function photosForStep(step: ProcessStep): { src: string; alt: string }[] {
  if (step.photos?.length) return step.photos;

  const room = roomBySlug(step.gallerySlug);
  const seen = new Set<string>();
  const pool: { src: string; alt: string }[] = [];

  const push = (photo: { src: string; alt: string } | ProcessPhoto | null | undefined) => {
    if (!photo?.src || seen.has(photo.src)) return;
    seen.add(photo.src);
    pool.push({ src: photo.src, alt: photo.alt });
  };

  push(room.photo);
  for (const photo of room.photos) push(photo);

  const offset = step.galleryOffset ?? 0;
  const sliced = pool.slice(offset, offset + 4);
  return sliced.length ? sliced : pool.slice(0, 4);
}

export function ProcessSteps({ heading, steps }: { heading: string; steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  if (!steps.length) return null;

  const current = steps[active] ?? steps[0];
  const photos = photosForStep(current);
  const before = steps.slice(0, active);
  const after = steps.slice(active + 1);

  return (
    <section className="bg-linen py-16 sm:py-24" aria-labelledby="process-steps-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="process-steps-heading" className="sr-only">
          {heading}
        </h2>

        <div role="tablist" aria-label={heading}>
          <div className="sm:hidden">
            <p className="text-center font-serif text-3xl text-primary">{current.navLabel}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 px-1">
              {steps.map((step, index) =>
                index === active ? null : (
                  <TabButton
                    key={step.title}
                    label={step.navLabel}
                    selected={false}
                    onSelect={() => setActive(index)}
                  />
                ),
              )}
            </div>
          </div>

          <div className="relative hidden min-h-[4.75rem] sm:block lg:min-h-[5.25rem]">
            <div className="flex items-center justify-between gap-6">
              <div className="flex max-w-[36%] flex-wrap content-center items-center gap-x-5 gap-y-1">
                {before.map((step, index) => (
                  <TabButton
                    key={step.title}
                    label={step.navLabel}
                    selected={false}
                    onSelect={() => setActive(index)}
                  />
                ))}
              </div>
              <div className="flex max-w-[36%] flex-wrap content-center items-center justify-end gap-x-5 gap-y-1">
                {after.map((step, index) => (
                  <TabButton
                    key={step.title}
                    label={step.navLabel}
                    selected={false}
                    onSelect={() => setActive(active + 1 + index)}
                  />
                ))}
              </div>
            </div>
            <p
              role="tab"
              id={`process-tab-${active}`}
              aria-selected
              aria-controls="process-panel"
              className="pointer-events-none absolute left-1/2 top-1/2 max-w-[40%] -translate-x-1/2 -translate-y-1/2 text-center font-serif text-4xl text-primary lg:text-[2.75rem]"
            >
              {current.navLabel}
            </p>
          </div>
        </div>

        <div
          id="process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${active}`}
          className="mt-8 sm:mt-10"
        >
          <PortableBody
            value={current.body}
            className="mx-auto max-w-xl text-center text-sm leading-relaxed text-foreground-muted sm:text-base"
          />

          <div
            className={
              photos.length === 1
                ? "mt-14 sm:mt-20"
                : "mt-14 grid grid-cols-2 gap-3 sm:mt-20 sm:gap-4 lg:grid-cols-4 lg:gap-5"
            }
          >
            {photos.map((photo) => (
              <div
                key={photo.src}
                className={
                  photos.length === 1
                    ? "relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden border border-walnut/30 bg-surface sm:max-w-md"
                    : "relative aspect-[4/5] overflow-hidden border border-walnut/30 bg-surface"
                }
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={photos.length === 1 ? "(max-width: 1024px) 90vw, 32rem" : "(max-width: 1024px) 50vw, 25vw"}
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TabButton({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-foreground-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {label}
    </button>
  );
}
