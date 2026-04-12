import { statsData } from "@/data/profile";

export function StatBox({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-4 transition-all hover:border-neutral-400">
      <span className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">{label}</span>
      <span className="mt-2 text-2xl font-bold text-neutral-900">{value}</span>
    </div>
  );
}

export function StatsWidgets() {
  return (
    <>
      {statsData.map((stat) => (
        <StatBox key={stat.label} label={stat.label} value={stat.value} />
      ))}
    </>
  );
}
