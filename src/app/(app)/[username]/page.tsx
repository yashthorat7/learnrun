"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useNotebooks, useUser } from "@/providers/store-provider";
import { NotebookCard } from "@/components/explore/NotebookCard";
import { SkeletonCard } from "@/components/ui";
import { PublicNotebook } from "@/lib/types";

export default function UserLibraryPage() {
  const { username } = useParams<{ username: string }>();
  const [loaded, setLoaded] = useState(false);
  const [publicNbs, setPublicNbs] = useState<PublicNotebook[]>([]);
  const { notebooks } = useNotebooks();
  const { user } = useUser();

  useEffect(() => {
    const fetchUserPublic = async () => {
      try {
        const res = await fetch(`/api/notebooks?type=public&username=${encodeURIComponent(username)}`);
        if (res.ok) {
          setPublicNbs((await res.json()) || []);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoaded(true);
      }
    };
    fetchUserPublic();
  }, [username]);

  const isViewingOwnLibrary = user.isLoggedIn && user.email.split("@")[0] === username;
  const userOwnedMatching = isViewingOwnLibrary
    ? notebooks
        .filter((nb) => nb.isPublic)
        .map((nb) => ({ id: nb.id, title: nb.title, isPublic: true, selectedGame: nb.selectedGame }))
    : [];

  const nonOwnedMatching = publicNbs.filter((c) => !userOwnedMatching.some((u) => u.id === c.id));
  const combined = [...userOwnedMatching, ...nonOwnedMatching].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="hide-scrollbar h-full w-full overflow-y-auto px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 flex flex-col items-center text-center">
          <span className="mb-2 text-xs font-bold tracking-tight text-neutral-400 uppercase">Public Library</span>
          <h1 className="mb-2 text-[32px] leading-none font-bold text-neutral-900">{username}&apos;s notebooks</h1>
          <p className="max-w-md text-sm text-neutral-500">Procedural 3d tracks generated and shared by {username}.</p>
        </header>

        {loaded && combined.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 p-8 text-center">
            <p className="text-sm font-medium text-neutral-500">No public notebooks found in this library</p>
          </div>
        ) : (
          <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {!loaded
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : combined.map((nb) => (
                  <NotebookCard key={nb.id} id={nb.id} title={nb.title} selectedGame={nb.selectedGame} />
                ))}
          </div>
        )}
      </div>
    </div>
  );
}
