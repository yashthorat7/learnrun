import { badges } from "@/lib/constants/badges";
import { Card, Tooltip } from "@/components/ui";
export function BadgesWidget() {
  return (
    <Card className="flex h-full flex-col p-4 shadow-sm transition-all hover:border-neutral-300">
      <h2 className="mb-4 text-[13px] font-bold text-neutral-900">Badges</h2>
      <div className="flex flex-wrap gap-3">
        {badges.map((b) => (
          <Tooltip key={b.id} content={`${b.label} — ${b.level}`}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-100 bg-neutral-50 text-xl transition-all duration-200 hover:scale-110 hover:border-neutral-200 hover:bg-white">
              {b.icon}
            </div>
          </Tooltip>
        ))}
      </div>
    </Card>
  );
}
