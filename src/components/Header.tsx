"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { communitiesNav, site } from "@/lib/site";
import { Button } from "./Button";
import { TourForm } from "./TourForm";

type NavItem =
  | { type: "link"; href: string; label: string }
  | {
      type: "dropdown";
      id: string;
      label: string;
      href: string;
      items: Array<{ href: string; label: string }>;
    };

const navItems: NavItem[] = [
  {
    type: "dropdown",
    id: "new-homes",
    label: "New Homes",
    href: "/new-homes/",
    items: [
      { href: "/new-homes/", label: "Available Homes" },
      { href: "/sold-homes/", label: "Sold Homes" },
      { href: "/build-on-your-land/", label: "Build On Your Land" },
    ],
  },
  { type: "link", href: "/home-designs/", label: "Home Designs" },
  {
    type: "dropdown",
    id: "communities",
    label: "Communities",
    href: "/communities/",
    items: communitiesNav.map((item) => ({ href: item.href, label: item.label })),
  },
  {
    type: "dropdown",
    id: "about",
    label: "About",
    href: "/about/",
    items: [
      { href: "/about/", label: "About Us" },
      { href: "/our-process/", label: "Our Process" },
      { href: "/the-difference/", label: "The Difference" },
      { href: "/options/", label: "Options" },
      { href: "/reviews/", label: "Reviews" },
      { href: "/gallery/", label: "Gallery" },
    ],
  },
  { type: "link", href: "/contact/", label: "Contact" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
    >
      <path
        d="M2 4l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const navLinkClass =
  "inline-flex min-h-11 items-center px-3 text-[0.95rem] text-foreground-muted hover:text-primary";

export function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [tourOpen, setTourOpen] = useState(false);

  const closeAll = useCallback(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || tourOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, tourOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <nav
          className="mx-auto flex h-[var(--nav-height-mobile)] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[var(--nav-height-desktop)] lg:px-8"
          aria-label="Primary"
        >
          <Link href="/" className="relative block h-10 w-36 shrink-0 sm:h-12 sm:w-44" onClick={closeAll}>
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              fill
              className="object-contain object-left"
              sizes="176px"
              priority
            />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              if (item.type === "link") {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={navLinkClass}>
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = openDropdown === item.id;
              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`${navLinkClass} gap-1.5`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onFocus={() => setOpenDropdown(item.id)}
                  >
                    {item.label}
                    <Chevron open={isOpen} />
                  </Link>
                  {isOpen ? (
                    <ul className="absolute left-0 top-full z-20 min-w-56 border border-border bg-background py-2 shadow-lg">
                      {item.items.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className="block px-4 py-2.5 text-sm text-foreground-muted hover:bg-surface hover:text-primary"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <span className="lg:hidden">
              <a
                href={`tel:${site.phoneTel}`}
                className="btn btn-primary inline-flex min-h-11 min-w-11 px-3 text-sm"
              >
                Call
              </a>
            </span>
            <Button
              type="button"
              onClick={() => setTourOpen(true)}
              className="hidden min-h-11 sm:!inline-flex"
            >
              Schedule a Tour
            </Button>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-foreground lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="sr-only">Menu</span>
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {mobileOpen ? (
          <div
            id="mobile-nav"
            className="max-h-[calc(100dvh-var(--nav-height-mobile))] overflow-y-auto border-t border-border bg-background lg:hidden"
          >
            <ul className="px-4 py-3">
              {navItems.map((item) => {
                if (item.type === "link") {
                  return (
                    <li key={item.href}>
                      <Link href={item.href} className="flex min-h-12 items-center text-base" onClick={closeAll}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const open = mobileAccordion === item.id;
                return (
                  <li key={item.id} className="border-b border-border">
                    <button
                      type="button"
                      className="flex min-h-12 w-full items-center justify-between text-left text-base"
                      aria-expanded={open}
                      onClick={() => setMobileAccordion(open ? null : item.id)}
                    >
                      {item.label}
                      <Chevron open={open} />
                    </button>
                    {open ? (
                      <ul className="pb-2 pl-3">
                        {item.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className="flex min-h-11 items-center text-foreground-muted"
                              onClick={closeAll}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col gap-2 px-4 pb-6">
              <a href={`tel:${site.phoneTel}`} className="btn btn-secondary w-full">
                Call {site.phoneDisplay}
              </a>
              <Button
                type="button"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  setTourOpen(true);
                }}
              >
                Schedule a Tour
              </Button>
            </div>
          </div>
        ) : null}
      </header>
      <TourForm open={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}
