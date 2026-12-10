"use client";

import { forwardRef, useMemo } from "react";
import HTMLFlipBook from "react-pageflip";
import { lookbookPages, type LookbookPage as LookbookPageData } from "@/lib/lookbook";

export type PageFlipApi = {
  flipNext: () => void;
  flipPrev: () => void;
  getCurrentPageIndex: () => number;
  turnToPage: (page: number) => void;
  flip: (page: number) => void;
};

export type FlipBookHandle = {
  pageFlip: () => PageFlipApi | undefined;
};

const PRELOAD_COUNT = 5;

const LookbookPage = forwardRef<
  HTMLDivElement,
  { page: LookbookPageData; eager: boolean; sizes: string; hard?: boolean }
>(function LookbookPage({ page, eager, sizes, hard }, ref) {
  return (
    <div ref={ref} className="lookbook-page" data-density={hard ? "hard" : "soft"}>
      <img
        src={page.srcSm}
        srcSet={`${page.srcSm} 773w, ${page.src} 1545w`}
        sizes={sizes}
        alt={page.alt}
        width={page.width}
        height={page.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={page.index === 1 ? "high" : "auto"}
        decoding="async"
        draggable={false}
      />
    </div>
  );
});

type LookbookFlipProps = {
  startPage: number;
  portrait: boolean;
  closed: boolean;
  width: number;
  height: number;
  sizes: string;
  onFlip: (page: number) => void;
};

export const LookbookFlip = forwardRef<FlipBookHandle, LookbookFlipProps>(function LookbookFlip(
  { startPage, portrait, closed, width, height, sizes, onFlip },
  ref,
) {
  const last = lookbookPages.length;
  const pages = useMemo(
    () =>
      lookbookPages.map((page, index) => (
        <LookbookPage
          key={page.file}
          page={page}
          eager={index < PRELOAD_COUNT}
          sizes={sizes}
          hard={index === 0 || index === last - 1}
        />
      )),
    [last, sizes],
  );

  return (
    <HTMLFlipBook
      ref={ref}
      className={closed && !portrait ? "lookbook-flip is-closed" : "lookbook-flip"}
      style={{ margin: "0 auto" }}
      startPage={startPage}
      size="fixed"
      width={width}
      height={height}
      minWidth={width}
      maxWidth={width}
      minHeight={height}
      maxHeight={height}
      drawShadow
      flippingTime={700}
      usePortrait={portrait}
      startZIndex={0}
      autoSize
      maxShadowOpacity={0.55}
      showCover
      mobileScrollSupport
      clickEventForward={false}
      useMouseEvents
      swipeDistance={40}
      showPageCorners
      disableFlipByClick={false}
      renderOnlyPageLengthChange
      onFlip={(event: { data: number }) => onFlip(event.data)}
    >
      {pages}
    </HTMLFlipBook>
  );
});
