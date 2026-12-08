import Link from "next/link";
import Image from "next/image";
import { communitiesNav, fullAddress, site } from "@/lib/site";

const mainLinks = [
  { href: "/new-homes/", label: "New Homes" },
  { href: "/home-designs/", label: "Home Designs" },
  { href: "/communities/", label: "Communities" },
  { href: "/build-on-your-land/", label: "Build On Your Land" },
  { href: "/about/", label: "About Us" },
  { href: "/our-process/", label: "Our Process" },
  { href: "/the-difference/", label: "The Difference" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/contact/", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-walnut text-on-dark">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="relative mb-4 h-12 w-44 bg-linen p-1">
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              fill
              className="object-contain"
              sizes="176px"
            />
          </div>
          <p className="font-serif text-lg text-on-dark">{site.name}</p>
          <p className="mt-3 text-sm text-on-dark/80">{fullAddress}</p>
          <p className="mt-2">
            <a className="link-on-dark" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            <a className="link-on-dark" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-sm">Communities</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {communitiesNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-on-dark">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-sm">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {mainLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-on-dark">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-sm">Follow</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={site.instagram} className="link-on-dark" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.facebook} className="link-on-dark" target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-on-dark/15 px-4 py-5 text-center text-xs text-on-dark/80 sm:px-6">
        <Link href="/privacy-policy/" className="link-on-dark">
          Privacy Policy
        </Link>
        <span className="mx-2">·</span>
        <span>Site designed by Noble Marketing and Design</span>
      </div>
    </footer>
  );
}
