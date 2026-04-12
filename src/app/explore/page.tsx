"use client";

import { useState, useEffect } from "react";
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
  const pageSize = 6;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredNotebooks = notebooksData.filter((nb) => nb.title.toLowerCase().includes(searchQuery.toLowerCase()));
  const totalPages = Math.ceil(filteredNotebooks.length / pageSize);
  const paginatedNotebooks = filteredNotebooks.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <div className="scrollbar-hide relative h-full w-full overflow-x-hidden overflow-y-auto px-2 py-6 md:px-4">
      <div className="mx-auto flex min-h-full max-w-7xl flex-col justify-center gap-10">
        <header className="flex flex-col items-center text-center">
          <h1 className="mb-6 max-w-lg text-[28px] leading-tight font-bold tracking-tight text-neutral-900">
            Discover what's possible in your next learning session today.
          </h1>
          <div className="w-full max-w-lg px-2">
            <FilterBar onSearchChange={setSearchQuery} />
          </div>
        </header>

        {isLoading ? (
          <ExploreLoadingState />
        ) : filteredNotebooks.length === 0 ? (
          <EmptyState searchQuery={searchQuery} />
        ) : (
          <div className="space-y-10">
            <section className="flex flex-col items-center">
              <h2 className="mb-3 text-center text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                Recently Opened
              </h2>
              <div className="grid w-full grid-cols-2 gap-3.5 md:grid-cols-4 lg:grid-cols-6">
                {filteredNotebooks.slice(0, 6).map((notebook) => (
                  <NotebookCard key={notebook.id} {...notebook} />
                ))}
              </div>
            </section>

            <section className="flex flex-col items-center">
              <h2 className="mb-3 text-center text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                All Collections
              </h2>
              <div className="grid w-full grid-cols-2 gap-3.5 md:grid-cols-4 lg:grid-cols-6">
                {paginatedNotebooks.map((notebook) => (
                  <NotebookCard key={notebook.id} {...notebook} />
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
