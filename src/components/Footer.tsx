import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const explore = [
  { href: "/new-homes/", label: "New Homes" },
  { href: "/home-designs/", label: "Home Designs" },
];

const learnMore = [
  { href: "/about/", label: "About Us" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/personal-options/", label: "Personal Choices" },
];

function FooterLink({
  href,
  children,
  external,
  className = "",
  label,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  label?: string;
}) {
  const classes = `footer-link inline-flex items-center ${className}`;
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
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M14.2 8.8h3.1V5.5h-3.1c-2.4 0-4.3 1.9-4.3 4.3v1.6H7.6v3.2h2.3V22h3.4v-7.4h2.9l.6-3.2h-3.5V9.8c0-.6.5-1 1-1Z" />
    </svg>
  );
}

function Socials() {
  return (
    <ul className="flex items-center gap-2.5">
      <li>
        <SocialLink href={site.instagram} label="Pine Hill Building Co. on Instagram">
          <InstagramIcon />
        </SocialLink>
      </li>
      <li>
        <SocialLink href={site.facebook} label="Pine Hill Building Co. on Facebook">
          <FacebookIcon />
        </SocialLink>
      </li>
    </ul>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-on-dark/45 text-on-dark transition-colors hover:border-gold hover:text-gold"
    >
      {children}
    </a>
  );
}

function ColumnTitle({ children }: { children: string }) {
  return (
    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-on-dark">{children}</p>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-walnut text-on-dark">
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 lg:px-12 lg:pt-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="flex shrink-0 flex-col items-center text-center sm:items-start sm:text-left">
            <Link href="/" className="inline-flex" aria-label={site.name}>
              <Image
                src={site.logos.stackedLight.src}
                alt={site.logos.stackedLight.alt}
                width={site.logos.stackedLight.width}
                height={site.logos.stackedLight.height}
                className="-my-2 h-36 w-auto object-contain lg:-my-3 lg:h-44"
              />
            </Link>
            <p className="mt-2 max-w-[16rem] text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold">
              {site.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:flex-row sm:items-start sm:justify-end lg:gap-16 xl:gap-20">
            <div className="order-1 flex flex-col items-start">
              <ColumnTitle>Explore</ColumnTitle>
              <nav className="mt-3 flex flex-col gap-0.5 text-[0.9rem] leading-7" aria-label="Explore">
                {explore.map((item) => (
                  <FooterLink key={item.href} href={item.href}>
                    {item.label}
                  </FooterLink>
                ))}
              </nav>
              <div className="mt-5 hidden sm:block">
                <Socials />
              </div>
            </div>

            <div className="order-3 col-span-2 text-[0.82rem] leading-6 text-on-dark/80 sm:order-2 sm:col-span-1 sm:text-[0.9rem] sm:leading-7">
              <ColumnTitle>Contact</ColumnTitle>
              <div className="mt-3 grid grid-cols-2 gap-x-4 sm:block">
                <div className="min-w-0">
                  <p className="min-w-0">
                    <FooterLink href={`mailto:${site.email}`} className="max-w-full !inline">
                      {site.email.replace("@", "@\u200b")}
                    </FooterLink>
                  </p>
                  <p>
                    <FooterLink href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</FooterLink>
                  </p>
                </div>
                <div className="min-w-0 sm:mt-3">
                  <p>{site.streetAddress}</p>
                  <p>
                    {site.addressLocality}, {site.addressRegion} {site.postalCode}
                  </p>
                </div>
              </div>
              <div className="mt-5 sm:hidden">
                <Socials />
              </div>
            </div>

            <div className="order-2 flex flex-col items-start sm:order-3">
              <ColumnTitle>Learn More</ColumnTitle>
              <nav className="mt-3 flex flex-col gap-0.5 text-[0.9rem] leading-7" aria-label="Learn more">
                {learnMore.map((item) => (
                  <FooterLink key={item.href} href={item.href}>
                    {item.label}
                  </FooterLink>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <p className="mt-10 flex flex-col items-center gap-y-1 border-t border-on-dark/10 px-12 py-5 pb-16 text-center text-[0.65rem] leading-5 text-on-dark/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start sm:gap-x-3 sm:px-0 sm:pb-5 sm:text-left">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <FooterLink href="/privacy-policy/" className="text-[0.65rem] text-on-dark/50">
            Privacy Policy
          </FooterLink>
          <span aria-hidden className="hidden sm:inline">
            ·
          </span>
          <span>
            Site designed by{" "}
            <FooterLink href="https://www.thenoblemarketing.com/" external className="text-[0.65rem] text-on-dark/50">
              Noble Marketing and Design
            </FooterLink>
          </span>
        </p>
      </div>
    </footer>
  );
}
