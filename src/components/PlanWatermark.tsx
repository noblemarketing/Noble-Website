import Image from "next/image";

function watermarkAlt(src: string) {
  if (src.includes("floor-plan") || src.includes("floor")) {
    return "Floor plan drawing of a Pine Hill Building Co. home";
  }
  if (src.includes("elevation-front")) {
    return "Front elevation drawing of a Pine Hill Building Co. home";
  }
  if (src.includes("elevation-right") || src.includes("elevation")) {
    return "Side elevation drawing of a Pine Hill Building Co. home";
  }
  if (src.includes("office-sketch")) {
    return "Line drawing of the Pine Hill Building Co. office";
  }
  return "Architectural drawing of a Pine Hill Building Co. home";
}

export function PlanWatermark({
  src,
  className = "right-6 top-8",
  size = "default",
  align = "left",
  imageClassName = "",
}: {
  src: string;
  className?: string;
  size?: "default" | "mission" | "section";
  align?: "left" | "center" | "right";
  imageClassName?: string;
}) {
  if (size === "section") {
    const objectAlign =
      align === "center" ? "object-center" : align === "right" ? "object-right" : "object-left";
    return (
      <div
        className={`pointer-events-none absolute z-0 overflow-hidden ${className}`}
        aria-hidden
      >
        <Image
          src={src}
          alt={watermarkAlt(src)}
          fill
          sizes="100vw"
          className={`object-contain ${objectAlign} opacity-10 ${imageClassName}`}
        />
      </div>
    );
  }

  const sizeClass =
    size === "mission"
      ? "h-auto w-[84rem] max-w-[calc(100vw-2rem)] max-h-none opacity-5"
      : "h-auto w-[min(42rem,calc(100%-1.5rem))] max-h-[min(27rem,calc(100%-1.5rem))] max-w-[calc(100%-1.5rem)] opacity-80";

  return (
    <Image
      src={src}
      alt={watermarkAlt(src)}
      width={1024}
      height={512}
      aria-hidden
      className={`pointer-events-none absolute z-0 object-contain ${sizeClass} ${className}`}
    />
  );
}
