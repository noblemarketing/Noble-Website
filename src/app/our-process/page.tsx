import Image from "next/image";
import { ProcessFaq } from "@/components/ProcessFaq";
import { ProcessSteps } from "@/components/ProcessSteps";
import { getOurProcessPage } from "@/lib/our-process";
import { portableToPlain } from "@/lib/portable";

export const metadata = { title: "Our Process" };

function schemaAnswer(text: string) {
  return text.replace(/\s*\[check:[^\]]+\]\s*/g, " ").replace(/\s+/g, " ").trim();
}

export default async function ProcessPage() {
  const page = await getOurProcessPage();
  const schemaFaqs = page.faqs.filter((faq) => faq.includeInSchema);
  const faqJsonLd =
    schemaFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: schemaFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: schemaAnswer(portableToPlain(faq.answer)),
            },
          })),
        }
      : null;

  return (
    <>
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src={page.hero.image?.src ?? ""}
          alt={page.hero.image?.alt ?? "Pine Hill Building Co. home exterior"}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{page.hero.eyebrow}</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            {page.hero.heading}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">{page.hero.supportingLine}</p>
        </div>
      </section>

      <ProcessSteps heading={page.stepsHeading} steps={page.steps} />

      {page.homesImage ? (
        <section className="relative aspect-[21/9] min-h-[16rem] w-full sm:min-h-[22rem] lg:min-h-[28rem]">
          <Image
            src={page.homesImage.src}
            alt={page.homesImage.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </section>
      ) : null}

      <ProcessFaq
        eyebrow={page.faqEyebrow}
        heading={page.faqHeading}
        intro={page.faqIntro}
        faqs={page.faqs}
      />
    </>
  );
}
