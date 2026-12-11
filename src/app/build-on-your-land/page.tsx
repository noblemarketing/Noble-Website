import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { HowItWorks } from "@/components/HowItWorks";
import { landPage } from "@/lib/data";

export const metadata = { title: "Build On Your Land" };

export default function LandPage() {
  const { eyebrow, headline, subtitle, hero, body } = landPage;

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{eyebrow}</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            {headline}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:mt-5 sm:text-base lg:text-lg">{subtitle}</p>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          {body.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 32)}
              className={`text-lg leading-relaxed text-foreground-muted ${index === 0 ? "" : "mt-6"}`}
            >
              {paragraph}
            </p>
          ))}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact/">Talk to Our Team</ButtonLink>
            <ButtonLink href="/home-designs/" variant="secondary">
              Explore Home Designs
            </ButtonLink>
          </div>
        </div>
      </section>

      <HowItWorks />
    </>
  );
}
