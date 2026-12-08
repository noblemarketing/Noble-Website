"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "phbc-splash-seen";

function isEmbeddedBrowser() {
  if (typeof window === "undefined") return true;
  try {
    if (window.self !== window.top) return true;
  } catch {
    return true;
  }
  const ua = navigator.userAgent || "";
  if (/FBAN|FBAV|Instagram|Line\/|TikTok|BytedanceWebview|Snapchat|WhatsApp|Twitter/i.test(ua)) {
    return true;
  }
  if (/; wv\)|\bwv\b/i.test(ua)) return true;
  return false;
}

export function HomeSplash() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const dismissed = useRef(false);

  useEffect(() => {
    if (isEmbeddedBrowser()) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setVisible(true);

    const dismiss = () => {
      if (dismissed.current) return;
      dismissed.current = true;
      setFading(true);
      window.setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore quota / private mode */
        }
      }, reduce ? 160 : 700);
    };

    const hold = reduce ? 400 : 2700;
    const timer = window.setTimeout(dismiss, hold);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-walnut ${
        fading ? "splash-fade" : ""
      }`}
      role="dialog"
      aria-label="Pine Hill Building Co."
      aria-modal="true"
      onClick={() => {
        if (dismissed.current) return;
        dismissed.current = true;
        setFading(true);
        window.setTimeout(() => {
          setVisible(false);
          try {
            sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            /* ignore */
          }
        }, 500);
      }}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-40 w-40 text-linen sm:h-52 sm:w-52"
        fill="none"
        aria-hidden
      >
        <path
          className="splash-frame"
          pathLength="1"
          d="M24 24 H176 V176 H24 Z"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        />
        <g
          className="splash-letters"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          <path pathLength="1" d="M52 156 V46 H108 C136 46 146 60 146 82 C146 106 134 118 108 118 H52" />
          <path pathLength="1" d="M96 46 V156" />
          <path pathLength="1" d="M148 46 V156" />
          <path pathLength="1" d="M96 102 H148" />
        </g>
      </svg>
    </div>
  );
}
