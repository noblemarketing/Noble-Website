import Image from "next/image";

export function PlanWatermark({
  src,
  className = "right-6 top-8",
  size = "default",
}: {
  src: string;
  className?: string;
  size?: "default" | "mission";
}) {
  const sizeClass =
    size === "mission"
      ? "w-[56rem] max-w-[calc(100vw-2rem)] max-h-none opacity-15"
      : "w-[min(28rem,calc(100%-1.5rem))] max-h-[min(18rem,calc(100%-1.5rem))] max-w-[calc(100%-1.5rem)] opacity-90";

  return (
    <Image
      src={src}
      alt=""
      width={1024}
      height={512}
      aria-hidden
      className={`pointer-events-none absolute z-0 h-auto object-contain ${sizeClass} ${className}`}
    />
  );
}
