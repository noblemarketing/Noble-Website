import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChoicesBook } from "@/components/ChoicesBook";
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
  as?: "h1" | "p";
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
      <section className="px-4 pb-6 pt-8 sm:px-8 sm:pt-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-2 md:gap-4">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={page.heroLeft.src}
              alt={page.heroLeft.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex aspect-square flex-col items-center justify-between bg-coconut px-8 py-10 sm:px-12 sm:py-12">
            <p className="font-serif text-[1.35rem] tracking-[0.28em] text-primary sm:text-2xl lg:text-[1.85rem]">
              PERSONAL
            </p>
            <div className="relative aspect-[3/4] w-[58%] max-w-[17rem] overflow-hidden">
              <Image
                src={page.titlePhoto.src}
                alt={page.titlePhoto.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-center"
              />
            </div>
            <p className="font-serif text-[1.35rem] tracking-[0.28em] text-primary sm:text-2xl lg:text-[1.85rem]">
              OPTIONS
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 text-center sm:py-28">
        <Marked
          as="h1"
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

      <ChoicesBook />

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
          &ldquo;{page.quote}&rdquo;
        </blockquote>
        <p className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
          {page.attribution}
        </p>
      </section>
    </div>
  );
}
