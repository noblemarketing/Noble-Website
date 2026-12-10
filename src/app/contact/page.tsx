import { ScheduleTourButton } from "@/components/ScheduleTourButton";
import { fullAddress, site } from "@/lib/site";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-primary sm:text-5xl">Let&apos;s talk about your home</h1>
      <p className="mt-5 max-w-2xl text-lg text-foreground-muted">
        Call, email or send us a note, whichever is easiest for you.
      </p>
      <div className="mt-8 space-y-2 text-lg">
        <p>{fullAddress}</p>
        <p>
          <a className="link" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
        </p>
        <p className="text-sm text-foreground-muted">
          <span className="placeholder-mark">placeholder</span>
          Live Contact page also lists {site.phoneContactPage} — confirm which number to publish.
        </p>
        <p>
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
        <ScheduleTourButton className="mt-6" />
      </div>
    </div>
  );
}
