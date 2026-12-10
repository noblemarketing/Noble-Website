import type { Metadata } from "next";
import Image from "next/image";
import { Lookbook } from "@/components/Lookbook";
import { personalOptionsPage } from "@/lib/data";

export const metadata: Metadata = {
  title: "Personal Options",
  robots: { index: false, follow: false },
};

export default function PersonalOptionsPage() {
  const page = personalOptionsPage;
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
          <h1 className="font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            {headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">{body}</p>
        </div>
      </section>

      <Lookbook />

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
