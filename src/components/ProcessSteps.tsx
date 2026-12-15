import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { processPage } from "@/lib/data";

type Step = (typeof processPage.steps)[number];

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <>
      {steps.map((step, index) => {
        const reverse = index % 2 === 1;
        return (
          <section
            key={step.title}
            id={`step-${step.number}`}
            className="grid scroll-mt-28 lg:h-[36rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          >
            <div
              className={`flex min-w-0 flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:h-full lg:px-16 lg:py-12 ${
                reverse ? "bg-surface lg:order-2" : "bg-background"
              }`}
            >
              <p className="eyebrow text-gold">{step.number}</p>
              <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-[2.5rem]">
                {step.title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">{step.body}</p>
              {step.cta && step.href ? (
                <ButtonLink href={step.href} className="mt-8 self-start">
                  {step.cta}
                </ButtonLink>
              ) : null}
            </div>
            <div
              className={`relative min-w-0 aspect-[5/3] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-0 ${
                reverse ? "lg:order-1" : ""
              }`}
            >
              <Image
                src={step.photo.src}
                alt={step.photo.alt}
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover ${step.photo.objectPosition ?? "object-center"}`}
              />
            </div>
          </section>
        );
      })}
    </>
  );
}
