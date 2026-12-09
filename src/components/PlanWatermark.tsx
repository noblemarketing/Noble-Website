import Image from "next/image";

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
          alt=""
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
      alt=""
      width={1024}
      height={512}
      aria-hidden
      className={`pointer-events-none absolute z-0 object-contain ${sizeClass} ${className}`}
    />
  );
}
