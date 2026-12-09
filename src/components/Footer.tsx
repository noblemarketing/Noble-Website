import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { fullAddress, site } from "@/lib/site";

const explore = [
  { href: "/new-homes/", label: "New Homes" },
  { href: "/home-designs/", label: "Home Designs" },
  { href: "/communities/", label: "Community" },
  { href: "/build-on-your-land/", label: "Build on Your Own Land" },
];

const connect = [
  { href: "/about/", label: "About Us" },
  { href: "/our-process/", label: "Our Process" },
  { href: "/the-difference/", label: "The Difference" },
];

const more = [
  { href: "/gallery/", label: "Gallery" },
  { href: "/personal-options/", label: "Personal Options" },
];

function FooterLink({
  href,
  children,
  external,
  className = "text-base",
  label,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  label?: string;
}) {
  const classes = `footer-link inline-flex min-h-11 items-center ${className}`;
  const inner = <span className="footer-link-label">{children}</span>;
  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={label}>
      {inner}
    </Link>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
      <path d="M14.2 8.8h3.1V5.5h-3.1c-2.4 0-4.3 1.9-4.3 4.3v1.6H7.6v3.2h2.3V22h3.4v-7.4h2.9l.6-3.2h-3.5V9.8c0-.6.5-1 1-1Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-walnut text-on-dark">
      <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-6">
        <div className="flex items-center border-b border-on-dark/15 px-4 py-10 sm:col-span-2 sm:px-6 lg:col-span-1 lg:border-b-0 lg:border-r lg:px-8">
          <Link href="/" className="inline-flex" aria-label={site.name}>
            <Image
              src={site.logos.stackedLight.src}
              alt=""
              width={site.logos.stackedLight.width}
              height={site.logos.stackedLight.height}
              className="h-36 w-auto object-contain sm:h-40"
            />
          </Link>
        </div>
        <div className="border-b border-on-dark/15 px-4 py-10 sm:px-6 lg:border-b-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Explore</h2>
          <ul className="mt-5 space-y-1">
            {explore.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-b border-on-dark/15 px-4 py-10 sm:border-l sm:px-6 lg:border-b-0 lg:border-l-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Connect</h2>
          <ul className="mt-5 space-y-1">
            {connect.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-b border-on-dark/15 px-4 py-10 sm:px-6 lg:border-b-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">More</h2>
          <ul className="mt-5 space-y-1">
            {more.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-b border-on-dark/15 px-4 py-10 sm:border-l sm:border-on-dark/15 sm:px-6 lg:border-b-0 lg:border-l-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Follow</h2>
          <ul className="mt-5 flex items-center gap-4">
            <li>
              <FooterLink href={site.instagram} external className="h-12 w-12 justify-center" label="Instagram">
                <InstagramIcon />
              </FooterLink>
            </li>
            <li>
              <FooterLink href={site.facebook} external className="h-12 w-12 justify-center" label="Facebook">
                <FacebookIcon />
              </FooterLink>
            </li>
          </ul>
        </div>
        <div className="px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Visit</h2>
          <p className="mt-5">
            <FooterLink href={`tel:${site.phoneTel}`} className="text-lg">
              {site.phoneDisplay}
            </FooterLink>
          </p>
          <p className="mt-2 max-w-xs text-sm text-on-dark/80">{fullAddress}</p>
          <p className="mt-2">
            <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
          </p>
          <p className="mt-6 text-xs text-on-dark/70">
            <FooterLink href="/privacy-policy/" className="text-xs">
              Privacy Policy
            </FooterLink>
          </p>
          <p className="mt-2 text-xs text-on-dark/70">
            Site designed by{" "}
            <FooterLink href="https://www.thenoblemarketing.com/" external className="text-xs">
              Noble Marketing and Design
            </FooterLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
