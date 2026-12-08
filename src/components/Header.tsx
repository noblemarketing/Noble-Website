"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { communityNavGroups, site } from "@/lib/site";
import { Button, ButtonLink } from "./Button";
import { TourForm } from "./TourForm";

type NavLink = { href: string; label: string };
type NavGroup = { heading: string; items: NavLink[] };
type NavSub = NavLink | NavGroup;

type NavItem =
  | { type: "link"; href: string; label: string }
  | {
      type: "dropdown";
      id: string;
      label: string;
      href: string;
      items: NavSub[];
    };

function isNavGroup(item: NavSub): item is NavGroup {
  return "heading" in item;
}

const leftNav: NavItem[] = [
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
    items: communityNavGroups.map((group) => ({
      heading: group.area,
      items: group.items,
    })),
  },
];

const aboutNav: NavItem = {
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
};

const navItems: NavItem[] = [...leftNav, aboutNav];

function PlusMark({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-2.5 w-2.5 shrink-0 transition-transform duration-300 ease-out ${open ? "rotate-45" : ""}`}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
    >
      <path
        d="M5 1v8M1 5h8"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="square"
      />
    </svg>
  );
}

function NavEntry({
  item,
  openDropdown,
  setOpenDropdown,
  navLinkClass,
  menuAlign = "left",
}: {
  item: NavItem;
  openDropdown: string | null;
  setOpenDropdown: (id: string | null) => void;
  navLinkClass: string;
  menuAlign?: "left" | "right";
}) {
  if (item.type === "link") {
    return (
      <li className="group/nav">
        <Link href={item.href} className={navLinkClass}>
          {item.label}
        </Link>
      </li>
    );
  }
  const isOpen = openDropdown === item.id;
  return (
    <li
      className="group/nav relative"
      onMouseEnter={() => setOpenDropdown(item.id)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <Link
        href={item.href}
        className={navLinkClass}
        aria-expanded={isOpen}
        aria-haspopup="true"
        onFocus={() => setOpenDropdown(item.id)}
      >
        {item.label}
        <PlusMark open={isOpen} />
      </Link>
      {isOpen ? (
        <ul
          className={`absolute top-full z-20 min-w-64 border border-border bg-linen py-2 shadow-[0_12px_32px_color-mix(in_srgb,var(--color-walnut)_12%,transparent)] ${
            menuAlign === "right" ? "right-0" : "left-0"
          }`}
        >
          {item.items.map((sub) =>
            isNavGroup(sub) ? (
              <li key={sub.heading} className="pt-1 first:pt-0">
                <p className="px-4 pb-1 pt-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                  {sub.heading}
                </p>
                <ul>
                  {sub.items.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block px-4 py-2 text-sm text-foreground-muted transition-colors duration-200 hover:bg-surface hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={sub.href}>
                <Link
                  href={sub.href}
                  className="block px-4 py-2.5 text-sm text-foreground-muted transition-colors duration-200 hover:bg-surface hover:text-gold"
                >
                  {sub.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      ) : null}
    </li>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAccordion, setMenuAccordion] = useState<string | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !menuOpen;
  const compact = scrolled || menuOpen;

  const closeAll = useCallback(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setMenuAccordion(null);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || tourOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, tourOpen]);

  const navLinkClass = overHero
    ? "inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-on-dark transition-colors duration-200 hover:text-gold group-hover/nav:text-gold"
    : "inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-foreground-muted transition-colors duration-200 hover:text-gold group-hover/nav:text-gold";

  return (
    <>
      {!isHome ? (
        <div
          className={`h-[var(--nav-height-compact)] ${compact ? "" : "lg:h-[var(--nav-height-desktop)]"}`}
          aria-hidden
        />
      ) : null}
      <header
        data-compact={compact ? "true" : "false"}
        data-over-hero={overHero ? "true" : "false"}
        className={`group/header fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          overHero ? "bg-transparent" : "bg-linen"
        }`}
      >
        <nav
          className="relative mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 lg:px-8 h-[var(--nav-height-compact)] lg:h-[var(--nav-height-desktop)] group-data-[compact=true]/header:lg:h-[var(--nav-height-compact)]"
          aria-label="Primary"
        >
          <div className="flex min-w-0 flex-1 items-center justify-start lg:pr-44">
            <button
              type="button"
              className={`inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden group-data-[compact=true]/header:lg:inline-flex ${
                overHero ? "text-on-dark" : "text-foreground"
              }`}
              aria-expanded={menuOpen}
              aria-controls="site-nav-panel"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">Menu</span>
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
                )}
              </svg>
            </button>

            <ul className="hidden items-center gap-5 lg:flex group-data-[compact=true]/header:lg:hidden xl:gap-7">
              {leftNav.map((item) => (
                <NavEntry
                  key={item.type === "link" ? item.href : item.id}
                  item={item}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                  navLinkClass={navLinkClass}
                />
              ))}
            </ul>
          </div>

          <Link
            href="/"
            className="pointer-events-auto absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2"
            onClick={closeAll}
          >
            <Image
              src={site.monogram.src}
              alt={site.monogram.alt}
              width={site.monogram.width}
              height={site.monogram.height}
              className={`h-10 w-10 object-contain lg:hidden group-data-[compact=true]/header:lg:block ${
                overHero ? "brightness-0 invert" : ""
              }`}
              priority
            />
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              className={`hidden h-12 w-auto object-contain lg:block group-data-[compact=true]/header:lg:hidden ${
                overHero ? "brightness-0 invert" : ""
              }`}
              priority
            />
          </Link>

          <div className="relative z-10 flex min-w-0 flex-1 items-center justify-end gap-2 lg:pl-40">
            <a
              href={`tel:${site.phoneTel}`}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden ${
                overHero ? "text-on-dark" : "text-foreground"
              }`}
              aria-label={`Call ${site.phoneDisplay}`}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6.5 3.75h2.2l1.1 3.3-1.5 1.5a14 14 0 0 0 7.05 7.05l1.5-1.5 3.3 1.1v2.2c0 .97-.79 1.8-1.77 1.8C9.6 19.2 4.8 14.4 4.8 8.52c0-.98.83-1.77 1.7-1.77Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="hidden min-w-0 flex-1 items-center justify-evenly lg:flex group-data-[compact=true]/header:lg:hidden">
              <ul className="flex items-center">
                <NavEntry
                  item={aboutNav}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                  navLinkClass={navLinkClass}
                  menuAlign="right"
                />
              </ul>
              <ButtonLink
                href="/contact/"
                className="min-h-11 px-3 text-[0.65rem] uppercase tracking-[0.18em] sm:px-6 sm:text-xs"
              >
                Contact Us
              </ButtonLink>
            </div>
            <ButtonLink
              href="/contact/"
              className={`min-h-11 px-3 text-[0.65rem] uppercase tracking-[0.18em] sm:px-6 sm:text-xs ${
                compact ? "" : "lg:hidden"
              }`}
            >
              Contact Us
            </ButtonLink>
          </div>
        </nav>

        {menuOpen ? (
          <div
            id="site-nav-panel"
            className="max-h-[calc(100dvh-var(--nav-height-compact))] overflow-y-auto border-t border-border bg-linen"
          >
            <ul className="mx-auto max-w-7xl px-4 py-3 lg:px-8">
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
                const open = menuAccordion === item.id;
                return (
                  <li key={item.id} className="border-b border-border">
                    <button
                      type="button"
                      className="flex min-h-12 w-full items-center justify-between text-left text-base"
                      aria-expanded={open}
                      onClick={() => setMenuAccordion(open ? null : item.id)}
                    >
                      {item.label}
                      <PlusMark open={open} />
                    </button>
                    {open ? (
                      <ul className="pb-2 pl-3">
                        {item.items.map((sub) =>
                          isNavGroup(sub) ? (
                            <li key={sub.heading} className="pt-2">
                              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                                {sub.heading}
                              </p>
                              <ul>
                                {sub.items.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      className="flex min-h-11 items-center text-foreground-muted"
                                      onClick={closeAll}
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ) : (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                className="flex min-h-11 items-center text-foreground-muted"
                                onClick={closeAll}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ),
                        )}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
              <li>
                <Link href="/contact/" className="flex min-h-12 items-center text-base" onClick={closeAll}>
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-6 lg:px-8">
              <a href={`tel:${site.phoneTel}`} className="btn btn-secondary inline-flex w-full lg:hidden">
                Call {site.phoneDisplay}
              </a>
              <Button
                type="button"
                className="w-full"
                onClick={() => {
                  setMenuOpen(false);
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
