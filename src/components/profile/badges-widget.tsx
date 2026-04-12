import { badges } from "@/data/profile";
import { Tooltip } from "@/components/tooltip";

export function BadgesWidget() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-4">
      <h2 className="mb-4 text-[10px] font-bold tracking-widest text-neutral-400 uppercase">Badges</h2>
      <div className="flex flex-wrap gap-3">
        {badges.map((badge) => (
          <Tooltip key={badge.id} content={`${badge.label} - ${badge.level}`}>
            <div className="flex h-12 w-12 cursor-help items-center justify-center rounded-full border border-neutral-100 bg-neutral-50 text-xl transition-all hover:scale-110 hover:border-neutral-200 hover:bg-white">
              {badge.icon}
            </div>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
