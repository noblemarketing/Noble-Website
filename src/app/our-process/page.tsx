import { ProcessSteps } from "@/components/ProcessSteps";
import { getOurProcessPage } from "@/lib/our-process";

export const metadata = { title: "Our Process" };

export default async function ProcessPage() {
  const page = await getOurProcessPage();

  return (
    <>
      <section className="bg-background px-4 py-14 text-center sm:px-6 sm:py-16">
        <p className="eyebrow">{page.hero.eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl text-primary sm:text-5xl lg:text-6xl">
          {page.hero.heading}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground-muted">
          {page.hero.supportingLine}
        </p>
      </section>
      <ProcessSteps heading={page.stepsHeading} steps={page.steps} />
    </>
  );
}
