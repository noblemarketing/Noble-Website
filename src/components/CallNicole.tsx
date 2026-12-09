"use client";

import { useEffect, useId, useRef, useState } from "react";
import { splashFramePaths, splashLogoViewBox, splashMonogramPath } from "@/data/splash-logo-paths";
import { site } from "@/lib/site";

function PhEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox={splashLogoViewBox} className={className} aria-hidden>
      {splashFramePaths.map((path) => (
        <path key={path.d} d={path.d} fill="none" stroke="currentColor" strokeWidth={5.5} />
      ))}
      <path d={splashMonogramPath} fill="currentColor" />
    </svg>
  );
}

function canHover() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
}

export function CallNicole() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (canHover()) return;
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[45]"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex min-h-14 items-center rounded-full bg-walnut text-on-dark shadow-[0_8px_24px_rgba(26,22,20,0.28)]">
        <div
          id={panelId}
          aria-hidden={!open}
          className={`overflow-hidden leading-none transition-[max-width,opacity,padding] duration-300 ${
            open ? "max-w-72 py-2.5 pl-5 pr-2 opacity-100" : "max-w-0 py-0 pl-0 pr-0 opacity-0"
          }`}
        >
          <p className="whitespace-nowrap font-serif text-[17px] leading-none text-on-dark">Call Nicole Enck</p>
          <p className="mt-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
            Sales Manager
          </p>
          <a
            href={`tel:${site.phoneTel}`}
            tabIndex={open ? 0 : -1}
            className="mt-1.5 inline-block whitespace-nowrap text-sm font-semibold tracking-wide text-gold underline-offset-2 hover:underline"
          >
            {site.phoneDisplay}
          </a>
        </div>
        <button
          type="button"
          className={`m-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-2 ring-gold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
            open ? "bg-gold text-walnut" : "bg-walnut text-linen hover:bg-gold hover:text-walnut"
          }`}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Hide Nicole Enck’s phone number" : "Call Nicole Enck"}
          onFocus={() => setOpen(true)}
          onClick={() => {
            if (canHover()) return;
            setOpen((value) => !value);
          }}
        >
          <PhEmblem className="h-7 w-7" />
        </button>
      </div>
    </div>
  );
}
