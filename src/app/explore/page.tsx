"use client";

import { useState, useEffect } from "react";
import { useNotebooks } from "@/lib/use-store";
import { notebooksData } from "@/data/explore";
import { FilterBar } from "@/components/explore/filter-bar";
import { NotebookCard } from "@/components/explore/notebook-card";
import { EmptyState } from "@/components/explore/empty-state";
import { ExploreLoadingState } from "@/components/explore/loading-skeleton";
import { Pagination } from "@/components/explore/pagination";

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const { notebooks: userNotebooks } = useNotebooks();
  const pageSize = 6;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const communityNotebooks = notebooksData;
  const userPublic = userNotebooks
    .filter((nb) => nb.isPublic)
    .map((nb) => ({ id: nb.id, title: nb.title, games: nb.games }));
  const allNotebooks = [
    ...userPublic,
    ...communityNotebooks.filter((c) => !userPublic.some((u) => u.title === c.title)),
  ];
  const filtered = allNotebooks.filter((nb) => nb.title.toLowerCase().includes(searchQuery.toLowerCase()));
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  return (
    <div className="scrollbar-hide relative h-full w-full overflow-x-hidden overflow-y-auto px-4 py-6">
      <div className="mx-auto flex min-h-full max-w-7xl flex-col justify-center gap-8">
        <header className="flex flex-col items-center text-center">
          <h1 className="mb-4 max-w-lg text-[28px] leading-tight font-bold tracking-tight text-neutral-900">
            Discover what&apos;s possible in your next learning session today.
          </h1>
          <div className="w-full max-w-lg">
            <FilterBar onSearchChange={handleSearch} />
          </div>
        </header>

        {isLoading ? (
          <ExploreLoadingState />
        ) : filtered.length === 0 ? (
          <EmptyState searchQuery={searchQuery} />
        ) : (
          <div className="space-y-8">
            {userPublic.length > 0 && (
              <section className="flex flex-col items-center">
                <h2 className="mb-3 text-center text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                  Your Notebooks
                </h2>
                <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
                  {userPublic.slice(0, 6).map((nb) => (
                    <NotebookCard key={nb.id} id={nb.id} title={nb.title} games={nb.games} />
                  ))}
                </div>
              </section>
            )}

            <section className="flex flex-col items-center">
              <h2 className="mb-3 text-center text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                Community
              </h2>
              <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
                {paginated.map((nb) => (
                  <NotebookCard key={nb.id} id={nb.id} title={nb.title} games={nb.games} />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
