import { ActivityDay } from "@/lib/types";

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-neutral-50",
  1: "bg-neutral-200",
  2: "bg-neutral-300",
  3: "bg-neutral-500",
  4: "bg-neutral-900",
};

export function ActivityHeatmap({ data = [] }: { data: ActivityDay[] }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4">
      <h2 className="mb-4 text-[10px] font-bold tracking-widest text-neutral-400 uppercase">Learning Intensity</h2>
      <div className="scrollbar-hide grid w-full grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto">
        {data.map((day, i) => (
          <div
            key={i}
            className={`h-2.5 w-2.5 rounded-[1.5px] ${LEVEL_COLORS[day.level]} transition-colors hover:ring-1 hover:ring-neutral-400`}
            title={`${day.date}: ${day.count} sessions`}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-end gap-2 px-1">
        <span className="text-[10px] text-neutral-400">Less</span>
        <div className="flex gap-[3px]">
          {[0, 1, 2, 3, 4].map((l) => (
            <div key={l} className={`h-2.5 w-2.5 rounded-[1.5px] ${LEVEL_COLORS[l]}`} />
          ))}
        </div>
        <span className="text-[10px] text-neutral-400">More</span>
      </div>
    </div>
  );
}
