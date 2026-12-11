import Image from "next/image";
import { ProcessSteps } from "@/components/ProcessSteps";
import { processPage } from "@/lib/data";
import { site } from "@/lib/site";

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
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-dark/90 sm:mt-5 sm:text-base lg:text-lg">{page.lede}</p>
        </div>
      </section>

      <section className="bg-linen px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-8 lg:gap-16">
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
            <Image
              src={site.logos.stackedDark.src}
              alt={site.logos.stackedDark.alt}
              width={site.logos.stackedDark.width}
              height={site.logos.stackedDark.height}
              className="hidden h-24 w-auto shrink-0 object-contain md:block lg:h-28"
            />
          </div>
        </div>
      </section>

      <ProcessSteps steps={page.steps} />
    </>
  );
}
