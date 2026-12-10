import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { CommunitiesMap } from "@/components/CommunitiesMap";
import { communities } from "@/lib/data";

export const metadata = { title: "Our Communities" };

export default function CommunitiesPage() {
  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src="/images/communities/hero.jpg"
          alt="Board-and-batten Pine Hill Building Co. home with wood garage doors"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{communities.length} Pine Hill Building Co. neighborhoods</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            Our Communities
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">
            Six neighborhoods across Lititz, Lancaster, Lebanon, and Cumberland County.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((community) => (
            <article key={community.slug} className="flex flex-col">
              <div className="relative aspect-[4/3]">
                <Image
                  src={community.photo.src}
                  alt={community.photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <h2 className="mt-3 font-serif text-xl text-primary">{community.name}</h2>
              <p className="mt-1 text-sm text-foreground-muted">{community.summary}</p>
              <ButtonLink href={`/communities/${community.slug}/`} variant="secondary" className="mt-4 self-start">
                Browse Homes
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>

      <CommunitiesMap ctaHref="/contact/" ctaLabel="Learn More" />
    </>
  );
}
