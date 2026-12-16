import { StubPage } from "@/components/StubPage";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy Policy", description: site.description };

export default function PrivacyPage() {
  return (
    <StubPage title="Privacy Policy">
      <p className="mt-6 text-foreground-muted">
        <span className="placeholder-mark">placeholder</span>
        Privacy policy copy still needed from Audrey / Noble.
      </p>
    </StubPage>
  );
}
