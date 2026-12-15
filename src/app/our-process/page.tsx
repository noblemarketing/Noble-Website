import Image from "next/image";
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

      <section className="bg-linen px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20">
            <div className="flex min-w-0 flex-1 gap-5 sm:gap-6">
              <span className="w-px shrink-0 self-stretch bg-gold" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="eyebrow text-gold">{page.introEyebrow}</p>
                <h2 className="mt-3 max-w-2xl font-serif text-3xl text-primary sm:text-4xl lg:text-[2.75rem]">
                  {page.introTitle}
                </h2>
                <div className="mt-5 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-foreground-muted">
                  {page.introBody.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
            <nav aria-label="Process steps" className="w-full shrink-0 lg:max-w-sm">
              <ol>
                {page.steps.map((step) => (
                  <li key={step.number} className="border-t border-walnut/10 last:border-b">
                    <a
                      href={`#step-${step.number}`}
                      className="group draw-underline-host flex items-baseline gap-4 py-4"
                    >
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">
                        {step.number}
                      </span>
                      <span className="font-serif text-xl text-primary sm:text-2xl">
                        <span className="draw-underline draw-underline-bar">{step.title}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <ProcessSteps steps={page.steps} />
    </>
  );
}
