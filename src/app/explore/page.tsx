"use client";

import { useState, useEffect } from "react";
import { useNotebooks, useUser } from "@/lib/use-store";
import { FilterBar } from "@/components/explore/filter-bar";
import { NotebookCard } from "@/components/explore/notebook-card";
import { EmptyState } from "@/components/explore/empty-state";
import { ExploreLoadingState } from "@/components/explore/loading-skeleton";
import { Pagination } from "@/components/explore/pagination";

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [publicNotebooks, setPublicNotebooks] = useState<any[]>([]);
  const { notebooks: userNotebooks } = useNotebooks();
  const { user } = useUser();
  const pageSize = 6;

  const fetchPublic = async (q: string = "") => {
    setIsLoading(true);
    try {
      const url = q ? `/api/notebooks?type=public&q=${encodeURIComponent(q)}` : "/api/notebooks?type=public";
      const res = await fetch(url);
      const data = await res.json();
      setPublicNotebooks(data || []);
    } catch (err) {
      setPublicNotebooks([]);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchPublic();
  }, []);

  const userItems = userNotebooks.filter(
    (nb) => nb.isPublic && nb.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const communityItems = publicNotebooks.filter((c) => !userNotebooks.some((u) => u.id === c.id));

  const totalPages = Math.ceil(communityItems.length / pageSize);
  const paginatedCommunity = communityItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const noResults = userItems.length === 0 && communityItems.length === 0;

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
    fetchPublic(q);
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
        ) : noResults ? (
          <div className="mx-auto flex h-[400px] w-full max-w-[400px] items-center justify-center text-center">
            <span className="text-[13px] font-medium text-neutral-400">No notebooks found</span>
          </div>
        ) : (
          <div className="space-y-8">
            {userItems.length > 0 && (
              <section className="flex flex-col items-center">
                <h2 className="mb-3 text-center text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                  Your Notebooks
                </h2>
                <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
                  {userItems.slice(0, 6).map((nb) => (
                    <NotebookCard key={nb.id} id={nb.id} title={nb.title} selectedGame={nb.selectedGame} />
                  ))}
                </div>
              </section>
            )}

            {communityItems.length > 0 && (
              <section className="flex flex-col items-center">
                <h2 className="mb-3 text-center text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                  Community
                </h2>
                <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
                  {paginatedCommunity.map((nb) => (
                    <NotebookCard key={nb.id} id={nb.id} title={nb.title} selectedGame={nb.selectedGame} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                )}
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
