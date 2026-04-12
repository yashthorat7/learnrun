import { StatItem } from "@/lib/types";

export function StatBox({ label, value }: StatItem) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-4 transition-all hover:border-neutral-400">
      <span className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">{label}</span>
      <span className="mt-2 text-2xl font-bold text-neutral-900">{value}</span>
    </div>
  );
}
