import { Card } from "@/components/ui";
export function SkeletonCard() {
  return (
    <Card className="flex aspect-square animate-pulse flex-col items-center justify-center p-4">
      <div className="flex flex-1 items-center justify-center">
        <div className="h-4 w-20 rounded bg-neutral-100" />
      </div>
      <div className="mt-auto h-2.5 w-12 rounded bg-neutral-100" />
    </Card>
  );
}
export function SkeletonNavItem() {
  return (
    <div className="flex h-10 animate-pulse items-center gap-2 rounded-xl px-2">
      <div className="h-6 w-6 shrink-0 rounded-xl bg-zinc-200" />
      <div className="h-4 w-24 rounded bg-zinc-200" />
    </div>
  );
}
