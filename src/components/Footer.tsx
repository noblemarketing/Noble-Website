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
  className = "text-[0.95rem]",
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

function NavColumn({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-serif text-sm uppercase tracking-[0.16em] text-gold">{title}</h2>
      <ul className="mt-3 space-y-0.5">
        {items.map((item) => (
          <li key={item.href}>
            <FooterLink href={item.href}>{item.label}</FooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-walnut text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-stretch gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,18rem)_minmax(0,1fr)] lg:gap-10">
          <div className="flex flex-col justify-center gap-6 text-center lg:text-left">
            <p className="mx-auto max-w-md text-[0.95rem] leading-relaxed text-on-dark/90 lg:mx-0">
              {site.description}
            </p>
            <ul className="flex items-center justify-center gap-3 lg:justify-start">
              <li>
                <FooterLink href={site.instagram} external className="h-12 w-12 justify-center !text-gold" label="Instagram">
                  <InstagramIcon />
                </FooterLink>
              </li>
              <li>
                <FooterLink href={site.facebook} external className="h-12 w-12 justify-center !text-gold" label="Facebook">
                  <FacebookIcon />
                </FooterLink>
              </li>
            </ul>
            <div className="space-y-1 text-sm text-on-dark/80">
              <p>
                <FooterLink href={`tel:${site.phoneTel}`} className="text-sm">
                  {site.phoneDisplay}
                </FooterLink>
              </p>
              <p>{fullAddress}</p>
              <p>
                <FooterLink href={`mailto:${site.email}`} className="text-sm">
                  {site.email}
                </FooterLink>
              </p>
            </div>
          </div>

          <div className="order-first flex flex-col items-center justify-center text-center lg:order-none">
            <Link href="/" className="inline-flex" aria-label={site.name}>
              <Image
                src={site.logos.stackedLight.src}
                alt={site.logos.stackedLight.alt}
                width={site.logos.stackedLight.width}
                height={site.logos.stackedLight.height}
                className="h-24 w-auto object-contain sm:h-28"
              />
            </Link>
            <Link
              href="/contact/"
              className="mt-5 font-serif text-lg uppercase tracking-[0.14em] text-gold"
            >
              <span className="footer-link-label border-b border-gold/50 pb-1">Contact Us</span>
            </Link>
            <p className="mt-5 text-xs leading-relaxed text-on-dark/75">
              © {new Date().getFullYear()} {site.name}
              <br />
              All rights reserved.
            </p>
            <p className="mt-3 text-xs text-on-dark/70">
              <FooterLink href="/privacy-policy/" className="text-xs">
                Privacy Policy
              </FooterLink>
            </p>
            <p className="mt-1 text-xs text-on-dark/70">
              Site designed by{" "}
              <FooterLink href="https://www.thenoblemarketing.com/" external className="text-xs">
                Noble Marketing and Design
              </FooterLink>
            </p>
          </div>

          <nav className="grid grid-cols-3 gap-4 sm:gap-6" aria-label="Footer">
            <NavColumn title="Explore" items={explore} />
            <NavColumn title="Connect" items={connect} />
            <NavColumn title="More" items={more} />
          </nav>
        </div>
      </div>
    </footer>
  );
}

