import { Card } from "@/components/ui";
import { ActivityDay } from "@/lib/types";
const LEVELS: Record<number, string> = {
  0: "bg-neutral-50",
  1: "bg-neutral-200",
  2: "bg-neutral-300",
  3: "bg-neutral-500",
  4: "bg-neutral-900",
};
export function Heatmap({ data = [] }: { data: ActivityDay[] }) {
  return (
    <Card className="flex h-full flex-col p-4 shadow-sm transition-all hover:border-neutral-300">
      <h2 className="mb-4 text-[13px] font-bold text-neutral-900">Learning Intensity</h2>
      <div className="hide-scrollbar grid w-full grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto">
        {data.map((d, i) => (
          <div
            key={i}
            className={`h-2.5 w-2.5 rounded-[1.5px] ${LEVELS[d.level]} transition-colors duration-200 hover:ring-1 hover:ring-neutral-400`}
            title={`${d.date}: ${d.count}`}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-end gap-2">
        <span className="text-[10px] text-neutral-400">Less</span>
        <div className="flex gap-[3px]">
          {[0, 1, 2, 3, 4].map((l) => (
            <div key={l} className={`h-2.5 w-2.5 rounded-[1.5px] ${LEVELS[l]}`} />
          ))}
        </div>
        <span className="text-[10px] text-neutral-400">More</span>
      </div>
    </Card>
  );
}
