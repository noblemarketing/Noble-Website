import Image from "next/image";
import { instagramPreview } from "@/lib/instagram";
import { site } from "@/lib/site";
import { ButtonLink } from "./Button";
import { InstagramReelTile } from "./InstagramReelTile";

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
          <div className="flex h-full flex-col items-center justify-center gap-5 text-center sm:gap-6">
            <Image
              src="/images/logos/ph-stamp-light.png"
              alt="Pine Hill Building Co. stamp: Integrity. Pride. Passion."
              width={511}
              height={505}
              className="h-36 w-36 object-contain sm:h-44 sm:w-44 lg:h-32 lg:w-32"
            />
            <h2
              id="instagram-feed-heading"
              className="max-w-sm font-serif text-2xl leading-snug text-on-dark sm:max-w-md sm:text-3xl lg:text-[1.85rem]"
            >
              Follow us on Instagram at <span className="whitespace-nowrap">{site.shortName}</span>
            </h2>
            <ButtonLink
              href={site.instagram}
              external
              target="_blank"
              rel="noreferrer"
              className="!min-h-12 !px-8 !text-base sm:!min-h-[3.35rem] sm:!px-10 sm:!text-[1.05rem]"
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
                  className="relative block aspect-[4/5] overflow-hidden bg-evergreen/40"
                >
                  {"video" in post && post.video ? (
                    <InstagramReelTile src={post.video} poster={post.src} />
                  ) : (
                    <Image
                      src={post.src}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 50vw, 22vw"
                      className="object-cover"
                    />
                  )}
                  {"video" in post && post.video ? <ReelBadge /> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
