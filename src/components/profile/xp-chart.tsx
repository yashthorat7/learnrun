import { progressData } from "@/data/profile";

export function XPChart() {
  const maxXP = Math.max(...progressData.map((d) => d.xp));
  const points = progressData
    .map((d, i) => `${(i / (progressData.length - 1)) * 100},${100 - (d.xp / maxXP) * 100}`)
    .join(" ");

  return (
    <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">Growth Trend</h2>
        <span className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">30 Day XP</span>
      </div>
      <div className="relative min-h-[100px] w-full flex-1">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-900"
            points={points}
          />
        </svg>
      </div>
    </div>
  );
}
