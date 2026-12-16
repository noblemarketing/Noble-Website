"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { splashFramePaths, splashLogoViewBox, splashMonogramPath } from "@/data/splash-logo-paths";
import { communityNavGroups, site } from "@/lib/site";
import { ButtonLink } from "./Button";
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
    id: "available-homes",
    label: "Available Homes",
    href: "/available-homes/",
    items: [
      { href: "/available-homes/", label: "Available Homes" },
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
  label: "About Us",
  href: "/about/",
  items: [
    { href: "/the-difference/", label: "The Difference" },
    { href: "/our-process/", label: "Our Process" },
  ],
};

const galleryNav: NavItem = { type: "link", href: "/gallery/", label: "Gallery" };

const navItems: NavItem[] = [...leftNav, galleryNav, aboutNav];

function MenuIcon() {
  return (
    <svg className="h-4 w-5" viewBox="0 0 20 16" fill="none" aria-hidden>
      <path d="M0 2h12" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <path d="M0 8h18" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      <path d="M0 14h12" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

function NavMonogram({ overHero }: { overHero: boolean }) {
  return (
    <svg
      viewBox={splashLogoViewBox}
      className={`hidden h-10 w-10 sm:h-14 sm:w-14 lg:h-16 lg:w-16 group-data-[compact=true]/header:block ${
        overHero ? "text-on-dark" : "text-foreground"
      }`}
      role="img"
      aria-label="Pine Hill Building Co. monogram"
    >
      {splashFramePaths.map((path) => (
        <path key={path.d} d={path.d} fill="none" stroke="currentColor" strokeWidth={5.5} />
      ))}
      <path d={splashMonogramPath} fill="currentColor" />
    </svg>
  );
}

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

function DropdownLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: string;
  className: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={`draw-underline-host ${className}`} onClick={onClick}>
      <span className="draw-underline">{children}</span>
    </Link>
  );
}

const sideNavLinkClass =
  "inline-flex min-h-9 items-center text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-gold";

function SideNavFold({
  open,
  id,
  children,
}: {
  open: boolean;
  id: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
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
                      <DropdownLink
                        href={link.href}
                        className="block px-4 py-2 text-sm text-foreground-muted"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {link.label}
                      </DropdownLink>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={sub.href}>
                <DropdownLink
                  href={sub.href}
                  className="block px-4 py-2.5 text-sm text-foreground-muted"
                >
                  {sub.label}
                </DropdownLink>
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
  const [menuSection, setMenuSection] = useState<string | null>(null);
  const [menuGroup, setMenuGroup] = useState<string | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isDesignsIndex = pathname === "/home-designs" || pathname === "/home-designs/";
  const isNewHomesIndex = pathname === "/available-homes" || pathname === "/available-homes/";
  const isAboutIndex = pathname === "/about" || pathname === "/about/";
  const isCommunitiesIndex = pathname === "/communities" || pathname === "/communities/";
  const isCommunityDetail = pathname.startsWith("/communities/") && !isCommunitiesIndex;
  const isSoldHomesIndex = pathname === "/sold-homes" || pathname === "/sold-homes/";
  const isLandIndex = pathname === "/build-on-your-land" || pathname === "/build-on-your-land/";
  const isGalleryIndex = pathname === "/gallery" || pathname === "/gallery/";
  const isPersonalChoices =
    pathname === "/gallery/personal-choices" || pathname === "/gallery/personal-choices/";
  const isDifferenceIndex = pathname === "/the-difference" || pathname === "/the-difference/";
  const isProcessIndex = pathname === "/our-process" || pathname === "/our-process/";
  const overHero =
    (isHome ||
      isDesignsIndex ||
      isNewHomesIndex ||
      isAboutIndex ||
      isCommunitiesIndex ||
      isCommunityDetail ||
      isSoldHomesIndex ||
      isLandIndex ||
      isGalleryIndex ||
      isPersonalChoices ||
      isDifferenceIndex ||
      isProcessIndex) &&
    !scrolled &&
    !menuOpen;
  const compact = scrolled || menuOpen;

  const closeAll = useCallback(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setMenuSection(null);
    setMenuGroup(null);
  }, []);

  const toggleMenuSection = useCallback((id: string) => {
    setMenuSection((current) => (current === id ? null : id));
    setMenuGroup(null);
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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeAll]);

  const navLinkClass = overHero
    ? "inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-on-dark transition-colors duration-200 hover:text-gold group-hover/nav:text-gold"
    : "inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-foreground-muted transition-colors duration-200 hover:text-gold group-hover/nav:text-gold";

  return (
    <>
      {!isHome &&
      !isDesignsIndex &&
      !isNewHomesIndex &&
      !isAboutIndex &&
      !isCommunitiesIndex &&
      !isSoldHomesIndex &&
      !isLandIndex &&
      !isGalleryIndex &&
      !isPersonalChoices &&
      !isDifferenceIndex &&
      !isProcessIndex ? (
        <div
          className={`h-[var(--nav-height-compact)] ${compact ? "" : "lg:h-[var(--nav-height-desktop)]"}`}
          aria-hidden
        />
      ) : null}
      <header
        data-compact={compact ? "true" : "false"}
        data-over-hero={overHero ? "true" : "false"}
        className={`group/header fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          menuOpen ? "bg-transparent" : overHero ? "bg-transparent" : "bg-linen"
        }`}
      >
        <nav
          className="relative mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 lg:px-8 h-[var(--nav-height-compact)] lg:h-[var(--nav-height-desktop)] group-data-[compact=true]/header:lg:h-[var(--nav-height-compact)]"
          aria-label="Primary"
        >
          <div className="flex min-w-0 flex-1 items-center justify-start lg:pr-44">
            <button
              type="button"
              className="relative z-[70] inline-flex h-11 w-11 items-center justify-center text-gold lg:hidden group-data-[compact=true]/header:lg:inline-flex"
              aria-expanded={menuOpen}
              aria-controls="site-nav-panel"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <MenuIcon />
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
            className={`pointer-events-auto absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 ${
              menuOpen ? "hidden" : ""
            }`}
            onClick={closeAll}
          >
            <span className="sr-only">{site.name}</span>
            <NavMonogram overHero={overHero} />
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              className={`h-9 w-auto max-w-[11rem] object-contain sm:h-10 sm:max-w-none lg:h-12 group-data-[compact=true]/header:hidden ${
                overHero ? "brightness-0 invert" : ""
              }`}
              priority
            />
          </Link>

          <div
            className={`relative z-10 flex min-w-0 flex-1 items-center justify-end gap-2 lg:pl-40 ${
              menuOpen ? "invisible" : ""
            }`}
          >
            <div className="hidden min-w-0 flex-1 items-center justify-evenly lg:flex group-data-[compact=true]/header:lg:hidden">
              <ul className="flex items-center gap-5 xl:gap-7">
                <NavEntry
                  item={galleryNav}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                  navLinkClass={navLinkClass}
                />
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
            <div className={`hidden sm:block ${compact ? "" : "lg:hidden"}`}>
              <ButtonLink
                href="/contact/"
                className="shrink-0 whitespace-nowrap px-4 text-[0.65rem] uppercase tracking-[0.18em] sm:px-6 sm:text-xs"
              >
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </nav>

        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          className={`fixed inset-0 z-[60] bg-walnut/35 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-label="Close menu"
          aria-hidden={!menuOpen}
          onClick={closeAll}
        />
        <div
          id="site-nav-panel"
          role="dialog"
          aria-modal={menuOpen}
          aria-label="Menu"
          aria-hidden={!menuOpen}
          {...(!menuOpen ? { inert: true } : {})}
          className={`fixed inset-y-0 left-0 z-[61] flex h-dvh w-[min(20.5rem,85vw)] flex-col bg-white shadow-[8px_0_32px_color-mix(in_srgb,var(--color-walnut)_16%,transparent)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:w-1/4 ${
            menuOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"
          }`}
        >
              <nav
                className="flex h-full min-h-0 flex-col overflow-y-auto px-6 pb-8 pt-[var(--nav-height-compact)] sm:px-8"
                aria-label="Menu"
              >
                <ul className="flex flex-col gap-3 pt-2">
                  <li>
                    <Link href="/" className={sideNavLinkClass} onClick={closeAll}>
                      Home
                    </Link>
                  </li>
                  {navItems.map((item) => {
                    if (item.type === "link") {
                      return (
                        <li key={item.href}>
                          <Link href={item.href} className={sideNavLinkClass} onClick={closeAll}>
                            {item.label}
                          </Link>
                        </li>
                      );
                    }
                    const sectionOpen = menuSection === item.id;
                    return (
                      <li key={item.id}>
                        <div className="flex items-center justify-between gap-2">
                          <Link href={item.href} className={sideNavLinkClass} onClick={closeAll}>
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-foreground transition-colors hover:text-gold"
                            aria-expanded={sectionOpen}
                            aria-controls={`side-nav-${item.id}`}
                            onClick={() => toggleMenuSection(item.id)}
                          >
                            <span className="sr-only">
                              {sectionOpen ? `Collapse ${item.label}` : `Expand ${item.label}`}
                            </span>
                            <PlusMark open={sectionOpen} />
                          </button>
                        </div>
                        <SideNavFold open={sectionOpen} id={`side-nav-${item.id}`}>
                          <ul className="flex flex-col gap-0.5 pb-2 pl-3 pt-1">
                            {item.items.map((sub) =>
                              isNavGroup(sub) ? (
                                <li key={sub.heading}>
                                  <button
                                    type="button"
                                    className="flex w-full items-center justify-between gap-2 py-1.5 text-left text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold"
                                    aria-expanded={menuGroup === sub.heading}
                                    aria-controls={`side-nav-group-${sub.heading.replace(/\s+/g, "-").toLowerCase()}`}
                                    onClick={() =>
                                      setMenuGroup((current) =>
                                        current === sub.heading ? null : sub.heading,
                                      )
                                    }
                                  >
                                    {sub.heading}
                                    <PlusMark open={menuGroup === sub.heading} />
                                  </button>
                                  <SideNavFold
                                    open={menuGroup === sub.heading}
                                    id={`side-nav-group-${sub.heading.replace(/\s+/g, "-").toLowerCase()}`}
                                  >
                                    <ul className="flex flex-col gap-0.5 pb-1 pl-2">
                                      {sub.items.map((link) => (
                                        <li key={link.href}>
                                          <DropdownLink
                                            href={link.href}
                                            className="block py-1.5 text-[0.9rem] leading-snug text-foreground"
                                            onClick={closeAll}
                                          >
                                            {link.label}
                                          </DropdownLink>
                                        </li>
                                      ))}
                                    </ul>
                                  </SideNavFold>
                                </li>
                              ) : (
                                <li key={sub.href}>
                                  <DropdownLink
                                    href={sub.href}
                                    className="block py-1.5 text-[0.9rem] leading-snug text-foreground"
                                    onClick={closeAll}
                                  >
                                    {sub.label}
                                  </DropdownLink>
                                </li>
                              ),
                            )}
                          </ul>
                        </SideNavFold>
                      </li>
                    );
                  })}
                  <li>
                    <Link href="/contact/" className={sideNavLinkClass} onClick={closeAll}>
                      Contact
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
      </header>
      <TourForm open={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}
