import { homeDesignsHowItWorks } from "@/lib/data";

const icons = [
  "/images/how-it-works/browse.png",
  "/images/how-it-works/build.png",
  "/images/how-it-works/personalize.png",
  "/images/how-it-works/choose.png",
];

function StepIcon({ src, label }: { src: string; label: string }) {
  const wide = src.includes("build.png");
  return (
    <span
      role="img"
      aria-label={label}
      className={`block h-16 bg-primary ${wide ? "w-24" : "w-16"}`}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

export function HowItWorks() {
  const { title, steps } = homeDesignsHowItWorks;

  return (
    <section className="bg-coconut py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl text-primary sm:text-4xl">{title}</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.number} className="flex flex-col items-start">
              <div className="flex items-center gap-4 sm:block">
                <StepIcon
                  src={icons[index]}
                  label={`${step.title} icon for the Pine Hill Building Co. home building process`}
                />
                <p className="font-serif text-3xl leading-none text-primary sm:mt-5 sm:text-2xl sm:leading-snug">
                  <span className="text-gold">{step.number} — </span>
                  {step.title}
                </p>
              </div>
              <p className="mt-3 text-foreground-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
