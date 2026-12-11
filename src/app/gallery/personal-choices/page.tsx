import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { Lookbook } from "@/components/Lookbook";
import { personalChoicesPage } from "@/lib/data";

export const metadata: Metadata = {
  title: "Personal Choices",
  robots: { index: false, follow: false },
};

export default function PersonalChoicesPage() {
  const page = personalChoicesPage;
  const headline = page.headline.replace(/^\[placeholder\]\s*/, "");
  const body = page.body.replace(/^\[placeholder\]\s*/, "");

  return (
    <div className="bg-background">
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={page.heroLeft.src}
          alt={page.heroLeft.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">Personal</p>
          <h1 className="mt-5 font-serif text-5xl uppercase tracking-[0.12em] leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            Choices
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:mt-5 sm:text-base lg:text-lg">{headline}</p>
          <p className="mt-4 max-w-xl text-base text-on-dark/80">{body}</p>
        </div>
      </section>

      <Lookbook />

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
            {page.selectionsLabel}
          </h2>
          <p className="mt-4 text-lg text-foreground-muted">{page.selectionsCaption}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {page.selections.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center sm:mt-12">
            <ButtonLink href="/gallery/">View Inspiration Gallery</ButtonLink>
          </div>
        </div>
      </section>

      <section className="relative aspect-[16/9] min-h-[18rem] w-full sm:min-h-[28rem]">
        <Image
          src={page.bandPhoto.src}
          alt={page.bandPhoto.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </section>

      <section className="px-6 py-16 text-center sm:py-24">
        <blockquote className="mx-auto max-w-2xl font-serif text-2xl leading-snug text-primary sm:text-3xl lg:text-[2.1rem]">
          &ldquo;{page.quote}&rdquo;
        </blockquote>
        <p className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
          {page.attribution}
        </p>
      </section>
    </div>
  );
}
