"use client";

import { useEffect, useRef, useState } from "react";
import {
  splashFramePaths,
  splashLogoViewBox,
  splashMonogramPath,
} from "@/data/splash-logo-paths";
import { SPLASH_PENDING_CLASS, SPLASH_STORAGE_KEY } from "@/lib/splash";

const DRAW_MS = 2000;

function clearPendingSplash() {
  document.documentElement.classList.remove(SPLASH_PENDING_CLASS);
}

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
    if (isEmbeddedBrowser()) {
      clearPendingSplash();
      return;
    }
    try {
      if (sessionStorage.getItem(SPLASH_STORAGE_KEY)) {
        clearPendingSplash();
        return;
      }
    } catch {
      clearPendingSplash();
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
          sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
        } catch {
          /* ignore quota / private mode */
        }
        clearPendingSplash();
      }, reduce ? 160 : 700);
    };

    const hold = reduce ? 900 : DRAW_MS;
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

  const skip = () => {
    if (dismissed.current) return;
    dismissed.current = true;
    setFading(true);
    window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      clearPendingSplash();
    }, 500);
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-walnut ${
        fading ? "splash-fade" : ""
      }`}
      role="dialog"
      aria-label="Pine Hill Building Co."
      aria-modal="true"
      onClick={skip}
    >
      <svg
        viewBox={splashLogoViewBox}
        className="h-36 w-36 text-linen sm:h-44 sm:w-44 md:h-52 md:w-52"
        aria-hidden
      >
        {splashFramePaths.map((path, index) => (
          <path
            key={index}
            d={path.d}
            pathLength={1}
            className="splash-stroke"
            fill="none"
            stroke="currentColor"
            strokeWidth={5.5}
            style={{
              animationDelay: `${path.delay}s`,
              animationDuration: `${path.duration}s`,
            }}
          />
        ))}
        <path d={splashMonogramPath} className="splash-shade" />
      </svg>
    </div>
  );
}
