import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { ProcessSteps } from "@/components/ProcessSteps";
import { processPage } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata = { title: "Our Process", description: site.description };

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
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-on-dark">
            {page.introEyebrow}
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-[1.15] text-on-dark sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]">
            {page.introTitle.split(", ").map((line, index, lines) => (
              <span key={line}>
                {index === 0 ? `${line},` : line}
                {index < lines.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-on-dark/90">
            {page.introBody[0]}
          </p>
          <ButtonLink href={page.introHref} className="mt-10">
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
