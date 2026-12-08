import { StubPage } from "@/components/StubPage";
import { landCopy } from "@/lib/data";

export const metadata = { title: "Build On Your Land" };

export default function LandPage() {
  return <StubPage title="Build On Your Land" body={landCopy} />;
}
