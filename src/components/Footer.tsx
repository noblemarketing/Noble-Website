import Link from "next/link";
import { fullAddress, site } from "@/lib/site";
import { ScheduleTourButton } from "./ScheduleTourButton";

const explore = [
  { href: "/new-homes/", label: "New Homes" },
  { href: "/home-designs/", label: "Home Designs" },
  { href: "/communities/", label: "Community" },
  { href: "/build-on-your-land/", label: "Build on Your Own Land" },
];

const connect = [
  { href: "/about/", label: "About Us" },
  { href: "/our-process/", label: "Our Process" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/reviews/", label: "Reviews" },
];

function FloorplanGraphic() {
  return (
    <svg
      viewBox="0 0 640 280"
      className="h-full w-full text-linen/35"
      fill="none"
      aria-hidden
    >
      <path
        stroke="currentColor"
        strokeWidth="1.25"
        d="M40 40 H280 V240 H40 Z M280 40 H600 V240 H280 Z M160 40 V240 M40 140 H160 M280 120 H440 V240 M440 40 V240 M440 160 H600 M360 120 V240"
      />
      <path stroke="currentColor" strokeWidth="1.25" d="M92 140 H92 M92 140 V168 H118" />
      <circle cx="118" cy="154" r="2" fill="currentColor" />
      <path stroke="currentColor" strokeWidth="1.25" d="M200 88 h36 v28 h-36 z M500 70 h48 v36 h-48 z" />
      <path stroke="currentColor" strokeWidth="1.25" d="M310 150 h40 v24 h-40 z M470 188 h56 v28 h-56 z" />
      <path stroke="currentColor" strokeWidth="1.4" d="M40 40 h24 M616 40 v24" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-walnut text-on-dark">
      <div className="border-b border-on-dark/15">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div className="hidden h-44 lg:block">
            <FloorplanGraphic />
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow">Start here</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-on-dark sm:text-6xl">
              Ready to find your home?
            </h2>
            <ScheduleTourButton className="mt-8" />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-on-dark/15 px-4 py-10 sm:px-6 lg:border-b-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Explore</h2>
          <ul className="mt-5 space-y-1">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-on-dark inline-flex min-h-11 items-center text-base">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-b border-on-dark/15 px-4 py-10 sm:border-l sm:px-6 lg:border-b-0 lg:border-l-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Connect</h2>
          <ul className="mt-5 space-y-1">
            {connect.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-on-dark inline-flex min-h-11 items-center text-base">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-b border-on-dark/15 px-4 py-10 sm:px-6 lg:border-b-0 lg:border-r lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Follow</h2>
          <ul className="mt-5 space-y-2">
            <li>
              <a
                href={site.instagram}
                className="link-on-dark inline-flex min-h-12 items-center text-lg"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.facebook}
                className="link-on-dark inline-flex min-h-12 items-center text-lg"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
        <div className="px-4 py-10 sm:border-l sm:border-on-dark/15 sm:px-6 lg:border-l-0 lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Visit</h2>
          <p className="mt-5">
            <a className="link-on-dark inline-flex min-h-11 items-center text-lg" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 max-w-xs text-sm text-on-dark/80">{fullAddress}</p>
          <p className="mt-2">
            <a className="link-on-dark inline-flex min-h-11 items-center" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className="mt-6">
            <Link href="/privacy-policy/" className="link-on-dark inline-flex min-h-11 items-center text-sm">
              Privacy Policy
            </Link>
          </p>
          <p className="mt-2 text-xs text-on-dark/70">Site designed by Noble Marketing and Design</p>
        </div>
      </div>
    </footer>
  );
}
