import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/gallery";
import { ButtonLink } from "./Button";

export function InspirationGallery() {
  return (
    <section id="inspiration-gallery" className="bg-linen py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-5 sm:gap-6">
          <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-gold">Photo gallery</p>
            <h2 className="mt-3 scroll-mt-28 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
              A look inside our homes
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
              Kitchens, fireplaces, front exteriors and more, from homes we&apos;ve built.
            </p>
            <div className="mt-10 grid gap-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room) => (
                <article key={room.slug} className="flex flex-col items-center">
                  <Link
                    href={`/gallery/?room=${room.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden"
                  >
                    <Image
                      src={room.photo.src}
                      alt={room.photo.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </Link>
                  <h3 className="mt-5 text-center font-serif text-lg uppercase tracking-[0.2em] text-primary sm:text-xl">
                    {room.label}
                  </h3>
                </article>
              ))}
            </div>
            <div className="mt-12 flex justify-center sm:mt-14">
              <ButtonLink href="/gallery/">View Full Gallery</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
