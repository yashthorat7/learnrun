export function ExploreLoadingState() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="flex aspect-square animate-pulse items-center justify-center rounded-2xl border border-neutral-100 bg-white">
          <div className="h-3 w-2/3 rounded bg-neutral-100" />
        </div>
      ))}
    </div>
  );
}
