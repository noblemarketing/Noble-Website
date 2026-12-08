import { Button, ButtonLink } from "@/components/Button";

export const metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Evergreen", token: "bg-evergreen", hex: "#34453A" },
  { name: "Gold", token: "bg-gold", hex: "#B79963" },
  { name: "Coconut", token: "bg-coconut", hex: "#E2DED2" },
  { name: "Linen", token: "bg-linen", hex: "#F8F6F1" },
  { name: "Walnut", token: "bg-walnut", hex: "#1A1614" },
] as const;

function TypeSample({
  surface,
  label,
}: {
  surface: string;
  label: string;
}) {
  const dark = surface.includes("evergreen") || surface.includes("walnut");
  return (
    <div className={`${surface} ${dark ? "on-dark text-on-dark" : "text-foreground"} p-6`}>
      <p className="eyebrow">{label}</p>
      <h2 className={`mt-2 font-serif text-3xl ${dark ? "text-on-dark" : "text-primary"}`}>
        Heading on {label}
      </h2>
      <p className={`mt-3 ${dark ? "text-on-dark/90" : "text-foreground-muted"}`}>
        Body copy. Pine Hill Building Co. builds in Lititz and Lancaster County with
        integrity, pride, and passion.
      </p>
      {dark ? (
        <a href="#buttons" className="link-on-dark mt-3 inline-block">
          Dark link
        </a>
      ) : (
        <a href="#buttons" className="link mt-3 inline-block">
          Light link
        </a>
      )}
    </div>
  );
}

export default function StyleGuidePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Internal</p>
      <h1 className="mt-2 font-serif text-4xl text-primary">Style guide</h1>
      <p className="mt-3 max-w-2xl text-foreground-muted">
        Temporary page for brand QA. Not linked in the nav. Delete before launch.
        Hover and tab through controls to check hover and focus-visible rings.
      </p>

      <h2 className="section-title mt-14 text-2xl">Swatches</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-5">
        {swatches.map((swatch) => (
          <li key={swatch.name}>
            <div className={`${swatch.token} aspect-square border border-border`} />
            <p className="mt-2 font-semibold">{swatch.name}</p>
            <p className="text-sm text-foreground-muted">{swatch.hex}</p>
          </li>
        ))}
      </ul>

      <h2 className="section-title mt-14 text-2xl">Type on surfaces</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <TypeSample surface="bg-linen" label="Linen" />
        <TypeSample surface="bg-coconut" label="Coconut" />
        <TypeSample surface="bg-evergreen" label="Evergreen" />
        <TypeSample surface="bg-walnut" label="Walnut" />
      </div>

      <h2 id="buttons" className="section-title mt-14 text-2xl">
        Buttons
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="bg-linen p-6">
          <p className="mb-4 font-semibold">On linen</p>
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <ButtonLink href="#buttons">Primary link</ButtonLink>
          </div>
        </div>
        <div className="bg-coconut p-6">
          <p className="mb-4 font-semibold">On coconut</p>
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
          </div>
        </div>
        <div className="on-dark bg-evergreen p-6 text-on-dark">
          <p className="mb-4 font-semibold">On evergreen</p>
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondaryOnDark">Secondary on dark</Button>
            <ButtonLink href="#buttons" variant="secondaryOnDark">
              Secondary link
            </ButtonLink>
          </div>
        </div>
        <div className="on-dark bg-walnut p-6 text-on-dark">
          <p className="mb-4 font-semibold">On walnut</p>
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondaryOnDark">Secondary on dark</Button>
          </div>
        </div>
      </div>

      <h2 className="section-title mt-14 text-2xl">Links</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="bg-linen p-6">
          <p>
            Light surface:{" "}
            <a href="#buttons" className="link">
              evergreen underlined
            </a>
          </p>
        </div>
        <div className="on-dark bg-evergreen p-6 text-on-dark">
          <p>
            Dark surface:{" "}
            <a href="#buttons" className="link-on-dark">
              gold underlined
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
