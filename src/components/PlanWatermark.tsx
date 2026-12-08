import Image from "next/image";

export function PlanWatermark({
  src,
  className = "right-6 top-8",
}: {
  src: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={1024}
      height={512}
      aria-hidden
      className={`pointer-events-none absolute z-0 h-auto w-[min(28rem,calc(100%-1.5rem))] max-h-[min(18rem,calc(100%-1.5rem))] max-w-[calc(100%-1.5rem)] object-contain opacity-90 ${className}`}
    />
  );
}
