import type { ReactNode } from "react";
import { homeDesignsHowItWorks } from "@/lib/data";

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-14 w-14 text-primary"
      fill="none"
      aria-hidden
    >
      <rect x="3.5" y="3.5" width="57" height="57" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7.5" y="7.5" width="49" height="49" stroke="currentColor" strokeWidth="1.5" />
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        {children}
      </g>
    </svg>
  );
}

function BrowseIcon() {
  return (
    <Frame>
      <path d="M16 20 h24 v26 H16 z" />
      <path d="M22 31 L28 25 L34 31" />
      <path d="M24 31 v8 h8 v-8" />
      <path d="M27 39 v-4 h2" />
      <path d="M22 42 h12" />
      <path d="M22 42 l2-1.6 M22 42 l2 1.6" />
      <path d="M34 42 l-2-1.6 M34 42 l-2 1.6" />
      <circle cx="44" cy="33" r="6.5" />
      <circle cx="44" cy="33" r="2.4" />
    </Frame>
  );
}

function ChooseIcon() {
  return (
    <Frame>
      <path d="M20 20 h24 v24 h-24 z" />
      <path d="M24 28 h8 v12" />
      <path d="M32 28 v12 h8" />
      <path d="M28 24 h8" />
      <path d="M38 38 l4 4 8 -10" />
    </Frame>
  );
}

function PersonalizeIcon() {
  return (
    <Frame>
      <path d="M18 22 h28 v20 h-28 z" />
      <path d="M18 34 h28" />
      <path d="M27 22 v20" />
      <path d="M22 38 h6" />
      <rect x="20" y="25" width="5" height="5" />
      <rect x="31" y="25" width="5" height="5" />
      <rect x="38" y="38" width="5" height="5" />
    </Frame>
  );
}

function BuildIcon() {
  return (
    <Frame>
      <path d="M16 48 h32" />
      <path d="M36 40 v8" />
      <path d="M34.5 40 h3" />
      <g transform="rotate(-40 29 30)">
        <path d="M27.5 22 v20" />
        <path d="M31.5 22 v20" />
        <path d="M27.5 42 h4" />
        <path d="M20 16 h19 v8 H20 z" />
        <path d="M20 24 l-4 6" />
        <path d="M24 24 l-3 6" />
      </g>
    </Frame>
  );
}

const icons = [BrowseIcon, ChooseIcon, PersonalizeIcon, BuildIcon];

export function HowItWorks() {
  const { title, steps } = homeDesignsHowItWorks;

  return (
    <section className="bg-coconut py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl text-primary sm:text-4xl">{title}</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <li key={step.number} className="flex flex-col items-start">
                <Icon />
                <p className="mt-5 font-serif text-xl text-primary sm:text-2xl">
                  <span className="text-gold">{step.number} — </span>
                  {step.title}
                </p>
                <p className="mt-3 text-foreground-muted">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
