"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LOOKBOOK_PAGE_COUNT,
  LOOKBOOK_PAGE_HEIGHT,
  LOOKBOOK_PAGE_WIDTH,
  lookbookPages,
} from "@/lib/lookbook";
import type { FlipBookHandle } from "./LookbookFlip";
import { ButtonLink } from "./Button";

const LookbookFlip = dynamic(() => import("./LookbookFlip").then((mod) => mod.LookbookFlip), {
  ssr: false,
});

function ChevronLeft() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function FullscreenIcon({ exit }: { exit: boolean }) {
  if (exit) {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function controlClass(disabled?: boolean) {
  return `inline-flex h-11 w-11 items-center justify-center border border-walnut/25 text-walnut transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-35 ${
    disabled ? "" : ""
  }`;
}

export function Lookbook() {
  const shellRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<FlipBookHandle>(null);
  const [page, setPage] = useState(0);
  const [portrait, setPortrait] = useState(true);
  const [pageSize, setPageSize] = useState({ width: 0, height: 0 });
  const [reduceMotion, setReduceMotion] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const isPortrait = window.matchMedia("(max-width: 767px)").matches;
    const availW = stage.clientWidth;
    const fullscreenActive = Boolean(document.fullscreenElement);
    const availH = fullscreenActive
      ? Math.max(240, (shellRef.current?.clientHeight ?? window.innerHeight) - 120)
      : Math.min(window.innerHeight * 0.9, 1200);
    const maxPageW = isPortrait ? availW : Math.floor(availW / 2);
    let width = maxPageW;
    let height = Math.round(width * (LOOKBOOK_PAGE_HEIGHT / LOOKBOOK_PAGE_WIDTH));
    if (height > availH) {
      height = Math.round(availH);
      width = Math.round(height * (LOOKBOOK_PAGE_WIDTH / LOOKBOOK_PAGE_HEIGHT));
    }
    width = Math.max(180, Math.round(width / 4) * 4);
    height = Math.round(width * (LOOKBOOK_PAGE_HEIGHT / LOOKBOOK_PAGE_WIDTH));
    setPortrait(isPortrait);
    setPageSize({ width, height });
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(motion.matches);
    syncMotion();
    setMotionReady(true);
    motion.addEventListener("change", syncMotion);

    measure();
    const stage = stageRef.current;
    const observer = stage ? new ResizeObserver(() => measure()) : null;
    if (stage && observer) observer.observe(stage);
    window.addEventListener("resize", measure);
    const onFs = () => {
      setFullscreen(Boolean(document.fullscreenElement));
      requestAnimationFrame(measure);
    };
    document.addEventListener("fullscreenchange", onFs);

    return () => {
      motion.removeEventListener("change", syncMotion);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, [measure]);

  useEffect(() => {
    const start = page;
    const end = Math.min(lookbookPages.length, start + 4);
    for (let i = start; i < end; i += 1) {
      const img = new window.Image();
      img.src = portrait ? lookbookPages[i].srcSm : lookbookPages[i].src;
    }
  }, [page, portrait]);

  const goNext = useCallback(() => {
    if (page >= LOOKBOOK_PAGE_COUNT - 1) return;
    if (reduceMotion) {
      setPage((current) => {
        if (current >= LOOKBOOK_PAGE_COUNT - 1) return current;
        if (portrait || current === 0) return current + 1;
        return Math.min(LOOKBOOK_PAGE_COUNT - 1, current + 2);
      });
      return;
    }
    bookRef.current?.pageFlip()?.flipNext();
  }, [page, portrait, reduceMotion]);

  const goPrev = useCallback(() => {
    if (page <= 0) return;
    if (reduceMotion) {
      setPage((current) => {
        if (current <= 0) return current;
        if (portrait || current <= 1) return Math.max(0, current - 1);
        return Math.max(0, current - 2);
      });
      return;
    }
    bookRef.current?.pageFlip()?.flipPrev();
  }, [page, portrait, reduceMotion]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const toggleFullscreen = useCallback(async () => {
    const shell = shellRef.current;
    if (!shell) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await shell.requestFullscreen();
      }
    } catch {
      // Fullscreen can be blocked by the browser; controls still work.
    }
  }, []);

  const lastIndex = LOOKBOOK_PAGE_COUNT - 1;
  const atStart = page <= 0;
  const atEnd = page >= lastIndex;
  const spreadRight = !portrait && page > 0 && page < lastIndex ? page + 1 : null;
  const pageLabel =
    spreadRight !== null
      ? `Pages ${page + 1}–${spreadRight + 1} of ${LOOKBOOK_PAGE_COUNT}`
      : `Page ${page + 1} of ${LOOKBOOK_PAGE_COUNT}`;
  const sizes = portrait ? "92vw" : "min(48vw, 900px)";
  const stageWidth = pageSize.width ? (portrait ? pageSize.width : pageSize.width * 2) : undefined;
  const showFlip = motionReady && !reduceMotion && pageSize.width > 0;

  return (
    <section className="bg-coconut py-10 sm:py-12 lg:py-14" aria-labelledby="lookbook-heading">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <p className="eyebrow text-gold">Lookbook</p>
        <h2 id="lookbook-heading" className="mt-3 font-serif text-3xl text-walnut sm:text-5xl">
          Personal Choices Catalog
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground-muted sm:text-base">
          Flip through finishes, fixtures, and details, page by page.
        </p>

        <div
          ref={shellRef}
          className="lookbook-shell mt-6 sm:mt-8"
        >
          <div
            ref={stageRef}
            className="lookbook-stage mx-auto w-full"
            style={
              pageSize.height
                ? { height: pageSize.height, maxWidth: stageWidth }
                : { minHeight: "22rem" }
            }
          >
            <div
              className="flex h-full items-center justify-center"
              style={stageWidth ? { width: stageWidth, maxWidth: "100%", margin: "0 auto" } : undefined}
            >
              {showFlip ? (
                <LookbookFlip
                  ref={bookRef}
                  key={`${portrait ? "p" : "l"}-${pageSize.width}`}
                  startPage={page}
                  portrait={portrait}
                  closed={page === 0}
                  width={pageSize.width}
                  height={pageSize.height}
                  sizes={sizes}
                  onFlip={setPage}
                />
              ) : motionReady && reduceMotion && pageSize.width > 0 ? (
                <FadeSpread
                  page={page}
                  portrait={portrait}
                  width={pageSize.width}
                  height={pageSize.height}
                  sizes={sizes}
                  onPrev={goPrev}
                  onNext={goNext}
                />
              ) : (
                <div className="h-full w-full max-w-[20rem] bg-linen" aria-hidden />
              )}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {pageLabel}
          </p>

          <div className="lookbook-controls mt-8 flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={goPrev}
              disabled={atStart}
              aria-label="Previous page"
              className={controlClass(atStart)}
            >
              <ChevronLeft />
            </button>
            <p className="min-w-[10.5rem] text-center text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
              {pageLabel}
            </p>
            <button
              type="button"
              onClick={goNext}
              disabled={atEnd}
              aria-label="Next page"
              className={controlClass(atEnd)}
            >
              <ChevronRight />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className={controlClass()}
            >
              <FullscreenIcon exit={fullscreen} />
            </button>
          </div>

          <div className="mt-8 flex justify-center sm:mt-10">
            <ButtonLink
              href="/lookbook/pine-hill-personal-choices-catalog.pdf"
              download="Pine-Hill-Building-Co-Personal-Choices-Catalog.pdf"
              external
            >
              Download the Catalog
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function FadeSpread({
  page,
  portrait,
  width,
  height,
  sizes,
  onPrev,
  onNext,
}: {
  page: number;
  portrait: boolean;
  width: number;
  height: number;
  sizes: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  const left = lookbookPages[page];
  const right = !portrait && page > 0 ? lookbookPages[page + 1] : undefined;
  const closed = page === 0;

  return (
    <div
      className={`lookbook-fade ${closed || portrait ? "lookbook-fade-cover" : ""}`}
      style={{ height }}
      onClick={(event) => {
        if (closed) {
          onNext();
          return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX - rect.left < rect.width / 2) onPrev();
        else onNext();
      }}
    >
      <FadePage page={left} width={width} height={height} sizes={sizes} />
      {right ? <FadePage page={right} width={width} height={height} sizes={sizes} /> : null}
    </div>
  );
}

function FadePage({
  page,
  width,
  height,
  sizes,
}: {
  page: (typeof lookbookPages)[number];
  width: number;
  height: number;
  sizes: string;
}) {
  return (
    <div className="lookbook-page lookbook-fade-page" style={{ width, height }}>
      <img
        key={page.file}
        src={page.srcSm}
        srcSet={`${page.srcSm} 773w, ${page.src} 1545w`}
        sizes={sizes}
        alt={page.alt}
        width={page.width}
        height={page.height}
        className="lookbook-fade-img"
        draggable={false}
      />
    </div>
  );
}
