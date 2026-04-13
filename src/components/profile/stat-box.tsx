import { Card } from "@/components/ui";
import { StatItem } from "@/lib/types";
export function StatBox({ label, value }: StatItem) {
  return (
    <Card className="flex h-full flex-col justify-between p-4 transition-colors duration-200 hover:border-neutral-400">
      <span className="text-[10px] font-bold text-neutral-400 uppercase">{label}</span>
      <span className="mt-2 text-2xl font-bold text-neutral-900">{value}</span>
    </Card>
  );
}
