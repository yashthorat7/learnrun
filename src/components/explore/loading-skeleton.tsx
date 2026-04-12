export function NotebookCardSkeleton() {
  return (
    <div className="aspect-square animate-pulse rounded-3xl border border-neutral-200 bg-white p-6">
      <div className="flex flex-1 items-center justify-center">
        <div className="h-4 w-3/4 rounded bg-neutral-100" />
      </div>
      <div className="mx-auto mt-auto h-3 w-1/2 rounded bg-neutral-100" />
    </div>
  );
}

export function ExploreLoadingState() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
      {[...Array(12)].map((_, i) => (
        <NotebookCardSkeleton key={i} />
      ))}
    </div>
  );
}
