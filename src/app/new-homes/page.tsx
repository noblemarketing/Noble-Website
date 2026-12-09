import Image from "next/image";
import { NewHomesFilter } from "@/components/NewHomesFilter";
import { availableHomes } from "@/lib/data";

export const metadata = { title: "New Homes" };

export default function NewHomesPage() {
  const list = availableHomes(20);
  return (
    <>
      <section className="on-dark relative min-h-[55vh] w-full text-on-dark sm:min-h-[70vh]">
        <Image
          src="/images/new-homes/hero.jpg"
          alt="Pine Hill Building Co. home exterior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-walnut/65" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[70vh] sm:px-6">
          <p className="eyebrow text-on-dark">{list.length} homes available</p>
          <h1 className="mt-5 font-serif text-4xl leading-snug text-on-dark sm:text-5xl lg:text-6xl">
            New Homes
          </h1>
          <p className="mt-5 max-w-xl text-lg text-on-dark/90">
            Available homes, including homes not in a named community, plus featured designs from
            Pine Hill Building Co.
          </p>
        </div>
      </section>

      <NewHomesFilter homes={list} />
    </>
  );
}
