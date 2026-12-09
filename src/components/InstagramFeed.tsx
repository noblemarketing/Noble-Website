import Image from "next/image";
import { instagramPreview, instagramProfile } from "@/lib/instagram";
import { site } from "@/lib/site";
import { ButtonLink } from "./Button";
import { InstagramReelTile } from "./InstagramReelTile";

function InstagramGlyph({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" />
    </svg>
  );
}

function ReelBadge() {
  return (
    <span className="absolute right-2.5 top-2.5 z-10 text-on-dark" aria-hidden>
      <svg viewBox="0 0 24 24" className="h-7 w-7 drop-shadow">
        <circle cx="12" cy="12" r="10" fill="rgba(26,22,20,0.55)" />
        <path d="M10 8.2v7.6L17 12 10 8.2Z" fill="currentColor" />
      </svg>
    </span>
  );
}

export function InstagramFeed() {
  return (
    <section className="on-dark bg-walnut text-on-dark" aria-labelledby="instagram-feed-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(16rem,0.34fr)_1fr] lg:items-center lg:gap-14 xl:gap-20">
          <div className="max-w-sm">
            <p className="eyebrow text-gold">On Instagram</p>
            <h2 id="instagram-feed-heading" className="mt-3 font-serif text-3xl text-on-dark sm:text-4xl lg:text-[2.75rem]">
              @{instagramProfile.username}
            </h2>
            <ButtonLink
              href={site.instagram}
              external
              target="_blank"
              rel="noreferrer"
              className="mt-8"
            >
              Follow
            </ButtonLink>
          </div>

          <ul className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:grid-cols-3 max-sm:[&>li:nth-child(n+5)]:hidden">
            {instagramPreview.map((post) => (
              <li key={post.src}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={post.alt}
                  className="group relative block aspect-[4/5] overflow-hidden bg-evergreen/40"
                >
                  {"video" in post && post.video ? (
                    <InstagramReelTile src={post.video} poster={post.src} />
                  ) : (
                    <Image
                      src={post.src}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                  {"video" in post && post.video ? <ReelBadge /> : null}
                  <span className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-walnut/45 text-on-dark opacity-0 transition-opacity duration-200 md:flex md:group-hover:opacity-100">
                    <InstagramGlyph />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
