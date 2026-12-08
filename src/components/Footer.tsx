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
  { href: "/options/", label: "Personal Choices" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/gallery/", label: "Gallery" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-walnut text-on-dark">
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
