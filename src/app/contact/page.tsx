import { StubPage } from "@/components/StubPage";
import { ScheduleTourButton } from "@/components/ScheduleTourButton";
import { fullAddress, site } from "@/lib/site";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <StubPage title="Contact Us">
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
    </StubPage>
  );
}
