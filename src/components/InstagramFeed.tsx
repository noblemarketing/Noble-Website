import Image from "next/image";
import { socialGridPhotos } from "@/lib/instagram";
import { site } from "@/lib/site";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
      <path d="M14.2 8.8h3.1V5.5h-3.1c-2.4 0-4.3 1.9-4.3 4.3v1.6H7.6v3.2h2.3V22h3.4v-7.4h2.9l.6-3.2h-3.5V9.8c0-.6.5-1 1-1Z" />
    </svg>
  );
}

export function InstagramFeed() {
  return (
    <section aria-labelledby="instagram-feed-heading">
      <div className="grid grid-cols-2 lg:grid-cols-3">
        <div className="on-dark col-span-2 flex flex-col justify-center bg-walnut px-6 py-12 text-on-dark sm:px-10 lg:col-span-1 lg:row-span-2 lg:px-12 lg:py-16">
          <h2 id="instagram-feed-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl">
            Follow along
          </h2>
          <p className="mt-5 max-w-sm text-base text-on-dark/85 sm:text-lg">
            Follow us on Instagram and Facebook to watch us build and stay current with Pine Hill.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center text-on-dark transition-colors hover:text-gold"
              aria-label="Pine Hill Building Co. on Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center text-on-dark transition-colors hover:text-gold"
              aria-label="Pine Hill Building Co. on Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>
        {socialGridPhotos.map((photo) => (
          <a
            key={photo.src}
            href={photo.href}
            target="_blank"
            rel="noreferrer"
            className="relative aspect-square overflow-hidden bg-walnut/10"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
