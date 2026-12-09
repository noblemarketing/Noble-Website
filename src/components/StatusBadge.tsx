import { type HomeStatus, statusLabel } from "@/lib/data";

const tone: Record<HomeStatus, string> = {
  available: "bg-gold text-walnut",
  "under-contract": "bg-evergreen text-on-dark",
  sold: "bg-walnut text-on-dark",
};

export function StatusBadge({
  status,
  className = "absolute left-3 top-3",
}: {
  status: HomeStatus;
  className?: string;
}) {
  return (
    <span
      className={`${className} px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] shadow-[0_2px_10px_rgba(26,22,20,0.28)] ${tone[status]}`}
    >
      {statusLabel(status)}
    </span>
  );
}
