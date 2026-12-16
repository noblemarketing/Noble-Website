import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { ProcessSteps } from "@/components/ProcessSteps";
import { processPage } from "@/lib/data";

export const metadata = { title: "Our Process" };

export default function ProcessPage() {
  const page = processPage;

  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={page.hero.src}
          alt={page.hero.alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{page.eyebrow}</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.12] text-on-dark sm:text-5xl lg:text-6xl">
            {page.title}
          </h1>
        </div>
      </section>

      <section className="bg-linen px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-primary">
            {page.introEyebrow}
          </p>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-[1.15] text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            {page.introTitle.split(", ").map((line, index, lines) => (
              <span key={line}>
                {index === 0 ? `${line},` : line}
                {index < lines.length - 1 ? <br /> : null}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">
            {page.introBody[0]}
          </p>
          <ButtonLink href={page.introHref} variant="walnut" className="mt-10">
            {page.introCta}
            <span aria-hidden className="ml-2">
              →
            </span>
          </ButtonLink>
        </div>
      </section>

      <ProcessSteps steps={page.steps} />
    </>
  );
}
