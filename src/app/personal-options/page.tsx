import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LookbookHero } from "@/components/LookbookHero";
import { personalOptionsPage } from "@/lib/data";

export const metadata: Metadata = {
  title: "Personal Options",
  robots: { index: false, follow: false },
};

function Marked({
  text,
  as: Tag = "p",
  className,
}: {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
}) {
  const marked = text.startsWith("[placeholder]");
  const clean = text.replace(/^\[placeholder\]\s*/, "");
  return (
    <Tag className={className}>
      {marked ? <span className="placeholder-mark">placeholder</span> : null}
      {clean}
    </Tag>
  );
}

export default function PersonalOptionsPage() {
  const page = personalOptionsPage;

  return (
    <div className="bg-background">
      <LookbookHero image={page.heroLeft} />

      <section className="px-6 py-20 text-center sm:py-28">
        <Marked
          as="h2"
          text={page.headline}
          className="mx-auto max-w-2xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.6rem]"
        />
        <Marked
          text={page.body}
          className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-foreground-muted sm:text-base"
        />
        <Link
          href={page.href}
          className="draw-underline-host mt-8 inline-flex text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground"
        >
          <span className="draw-underline">{page.cta}</span>
        </Link>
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

      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-right font-serif text-2xl text-primary sm:text-3xl">{page.selectionsLabel}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {page.selections.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <Marked
            text={page.selectionsCaption}
            className="mt-5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted"
          />
        </div>
      </section>

      <section className="relative aspect-[16/9] min-h-[18rem] w-full sm:min-h-[30rem]">
        <Image
          src={page.lifestylePhoto.src}
          alt={page.lifestylePhoto.alt}
          fill
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
      </section>

      <section className="px-6 py-16 text-center sm:py-24">
        <blockquote className="mx-auto max-w-2xl font-serif text-2xl leading-snug text-primary sm:text-3xl lg:text-[2.1rem]">
          “{page.quote}”
        </blockquote>
        <p className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
          {page.attribution}
        </p>
      </section>
    </div>
  );
}
