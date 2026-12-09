import Image from "next/image";
import { aboutBandPhoto } from "@/lib/data";
import { instagramPosts, instagramProfile } from "@/lib/instagram";

function GridIcon({ active }: { active?: boolean }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z"
        stroke="currentColor"
        strokeWidth={active ? "1.8" : "1.4"}
      />
    </svg>
  );
}

function ReelsIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 9.2 16 12l-6 2.8V9.2Z" fill="currentColor" />
    </svg>
  );
}

function TaggedIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function InstagramFeed() {
  const profile = instagramProfile;

  return (
    <section className="relative overflow-hidden" aria-labelledby="instagram-feed-heading">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -inset-[12%] blur-xl">
          <Image
            src={aboutBandPhoto.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-walnut/25" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-7xl justify-end px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
        <div className="w-full max-w-[23.5rem] bg-linen/40 p-4 shadow-[0_20px_50px_color-mix(in_srgb,var(--color-walnut)_18%,transparent)] backdrop-blur-md sm:p-5">
          <div className="flex items-start gap-4">
            <a href={profile.href} className="shrink-0" target="_blank" rel="noreferrer">
              <span className="block overflow-hidden rounded-full ring-2 ring-gold/90 ring-offset-2 ring-offset-transparent">
                <Image
                  src={profile.avatar.src}
                  alt={profile.avatar.alt}
                  width={profile.avatar.width}
                  height={profile.avatar.height}
                  className="h-16 w-16 object-cover object-center"
                />
              </span>
            </a>
            <div className="min-w-0 pt-0.5">
              <p id="instagram-feed-heading" className="font-semibold tracking-wide text-foreground">
                {profile.username}
              </p>
              <p className="mt-0.5 text-sm text-foreground">{profile.name}</p>
            </div>
          </div>

          <p className="mt-3 flex flex-wrap gap-x-4 text-[0.78rem] text-foreground">
            <span>
              <span className="font-semibold">{profile.posts}</span> posts
            </span>
            <span>
              <span className="font-semibold">{profile.followers.toLocaleString("en-US")}</span> followers
            </span>
            <span>
              <span className="font-semibold">{profile.following}</span> following
            </span>
          </p>

          <div className="mt-3 text-[0.8rem] leading-relaxed text-foreground">
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-around border-y border-walnut/15 py-2.5 text-foreground-muted">
            <span className="text-gold" aria-hidden>
              <GridIcon active />
            </span>
            <span aria-hidden>
              <ReelsIcon />
            </span>
            <span aria-hidden>
              <TaggedIcon />
            </span>
          </div>

          <div className="mt-1 grid grid-cols-3 gap-[2px]">
            {instagramPosts.map((post) => (
              <a
                key={post.src}
                href={post.href}
                target="_blank"
                rel="noreferrer"
                className="relative aspect-square overflow-hidden bg-walnut/10"
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="120px"
                  className="object-cover object-center"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
