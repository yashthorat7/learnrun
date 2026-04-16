import { StatItem } from "@/lib/types";

export function StatBox({ label, value }: StatItem) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-neutral-300">
      <span className="text-[12px] font-medium text-neutral-400">{label}</span>
      <span className="mt-2 text-3xl font-bold text-neutral-900">{value}</span>
    </div>
  );
}
