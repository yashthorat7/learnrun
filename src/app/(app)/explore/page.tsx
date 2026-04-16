"use client";
import { useState, useEffect } from "react";
import { useNotebooks } from "@/providers/store-provider";
import { SearchBar } from "@/components/explore/search-bar";
import { NotebookCard } from "@/components/explore/notebook-card";
import { Pagination } from "@/components/explore/pagination";
import { SkeletonCard } from "@/components/ui";
import { GAMES } from "@/lib/constants/games";
import { PublicNotebook } from "@/lib/types";
const TABS = ["All", ...GAMES.map((g) => g.label)];
export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState("All");
  const [publicNbs, setPublicNbs] = useState<PublicNotebook[]>([]);
  const { notebooks } = useNotebooks();
  const pageSize = 12;
  const fetchPublic = async (q = "") => {
    const url = q ? `/api/notebooks?type=public&q=${encodeURIComponent(q)}` : "/api/notebooks?type=public";
    const res = await fetch(url);
    setPublicNbs((await res.json()) || []);
    setLoaded(true);
  };
  useEffect(() => {
    fetchPublic();
  }, []);
  const handleSearch = (q: string) => {
    setQuery(q);
    setPage(1);
    fetchPublic(q);
  };
  const userPublic = notebooks
    .filter((nb) => nb.isPublic && nb.title.toLowerCase().includes(query.toLowerCase()))
    .map((nb) => ({ id: nb.id, title: nb.title, isPublic: true, selectedGame: nb.selectedGame }));
  const communityOnly = publicNbs.filter((c) => !notebooks.some((u) => u.id === c.id));
  const all = [...userPublic, ...communityOnly].sort((a, b) => a.title.localeCompare(b.title));
  const filtered = tab === "All" ? all : all.filter((nb) => nb.selectedGame === tab);
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  return (
    <div className="hide-scrollbar h-full w-full overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col items-center text-center">
          <h1 className="mb-4 max-w-lg text-[28px] leading-tight font-bold tracking-tight text-neutral-900">
            Discover what&apos;s possible in your next learning session.
          </h1>
          <SearchBar onSearch={handleSearch} />
        </header>
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setPage(1);
              }}
              className={`rounded-xl border px-4 py-2 text-[13px] font-medium transition-all active:scale-[0.98] ${
                tab === t
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 text-neutral-500 hover:bg-neutral-50"
              }`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          {!loaded
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : paginated.map((nb) => (
                <NotebookCard key={nb.id} id={nb.id} title={nb.title} selectedGame={nb.selectedGame} />
              ))}
        </div>
        {loaded && <Pagination page={page} total={totalPages} onChange={setPage} />}
      </div>
    </div>
  );
}
