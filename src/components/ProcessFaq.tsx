"use client";

import { useState } from "react";
import { PortableBody } from "@/components/PortableBody";
import type { ProcessFaq as ProcessFaqItem } from "@/lib/our-process";

function PlusMark({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3 w-3 shrink-0 text-gold transition-transform duration-300 ease-out ${open ? "rotate-45" : ""}`}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
    >
      <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.15" strokeLinecap="square" />
    </svg>
  );
}

export function ProcessFaq({
  eyebrow,
  heading,
  intro,
  faqs,
}: {
  eyebrow: string;
  heading: string;
  intro: string;
  faqs: ProcessFaqItem[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  if (!faqs.length) return null;

  return (
    <section className="bg-linen py-16 sm:py-24 lg:py-28" aria-labelledby="process-faq-heading">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <p className="eyebrow">{eyebrow}</p>
        <h2
          id="process-faq-heading"
          className="mt-4 scroll-mt-28 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]"
        >
          {heading}
        </h2>
        <p className="mt-4 text-foreground-muted">{intro}</p>
        <div className="mt-10 border-y border-walnut/20">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `process-faq-panel-${index}`;
            return (
              <div key={faq.question} className="border-b border-walnut/20 last:border-b-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="font-serif text-lg leading-snug text-primary sm:text-xl">
                    {faq.question}
                  </span>
                  <PlusMark open={isOpen} />
                </button>
                {isOpen ? (
                  <div id={panelId}>
                    <PortableBody
                      value={faq.answer}
                      className="pb-6 text-sm leading-relaxed text-foreground-muted sm:text-base"
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
