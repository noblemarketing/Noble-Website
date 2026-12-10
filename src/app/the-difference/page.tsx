import { StubPage } from "@/components/StubPage";
import { differenceCopy } from "@/lib/data";

export const metadata = { title: "The Difference" };

export default function DifferencePage() {
  return <StubPage title="The Pine Hill Building Co. Difference" body={differenceCopy} />;
}
