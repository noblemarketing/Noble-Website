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
            <h2 className="scroll-mt-28 font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
              Inspiration Gallery
            </h2>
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
                      className="object-cover transition duration-500 hover:scale-[1.03]"
                    />
                  </Link>
                  <h3 className="mt-5 text-center font-serif text-lg uppercase tracking-[0.2em] text-primary sm:text-xl">
                    {room.label}
                  </h3>
                  <ButtonLink href={`/gallery/?room=${room.slug}`} className="mt-4">
                    View Gallery
                  </ButtonLink>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
