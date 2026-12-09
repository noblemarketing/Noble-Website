import Image from "next/image";
import Link from "next/link";
import { aboutPage, rooms } from "@/lib/data";

export const metadata = { title: "About Us" };

const gallery = [rooms[0], rooms[2], rooms[3]];

export default function AboutPage() {
  const { hero, quote, quoteBody, story } = aboutPage;

  return (
    <>
      <section className="relative min-h-[55vh] w-full sm:min-h-[72vh]">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </section>

      <section className="bg-background px-4 py-16 text-center sm:px-6 sm:py-24">
        <h1 className="mx-auto max-w-3xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.75rem]">
          {quote}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-foreground-muted sm:text-base">
          {quoteBody}
        </p>
      </section>

      <section className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="on-dark flex flex-col justify-center bg-walnut px-8 py-14 text-on-dark sm:px-14 lg:px-16 lg:py-16">
          <h2 className="font-serif text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Who
            <br />
            We Are
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-on-dark/85 sm:text-base">{story.body}</p>
          <p className="mt-8 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-on-dark/80">
            {story.lines}
          </p>
          <Link
            href={story.href}
            className="mt-8 inline-flex w-fit items-center text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-on-dark"
          >
            {story.cta}
          </Link>
        </div>
        <div className="relative aspect-[5/3] min-h-[16rem] lg:aspect-auto lg:min-h-full">
          <Image
            src={story.photo.src}
            alt={story.photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      <section className="bg-background px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3 sm:gap-5">
          {gallery.map((room) => (
            <div key={room.slug} className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={room.photo.src}
                alt={room.photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
