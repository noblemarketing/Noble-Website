import { NewHomesFilter } from "@/components/NewHomesFilter";
import { availableHomes } from "@/lib/data";

export const metadata = { title: "New Homes" };

export default function NewHomesPage() {
  const list = availableHomes(20);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-primary">New Homes</h1>
      <p className="mt-3 max-w-2xl text-foreground-muted">
        Available homes, including homes not in a named community, plus featured designs from Pine
        Hill Building Co.
      </p>
      <NewHomesFilter homes={list} />
    </div>
  );
}
