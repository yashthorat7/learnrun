"use client";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import { ChevronDown, Play, Trash2, Check, Car, Keyboard } from "lucide-react";
import { useNotebooks } from "@/providers/store-provider";
import { GAMES } from "@/lib/constants/games";
import { useToast } from "@/components/ui";
import { animations } from "@/lib/utils/animations";
import { TopicList } from "@/components/ui/TopicList";
import { Notebook, NotebookPage } from "@/components/ui/Notebook";
import { Notebook as NotebookType } from "@/lib/types";

export default function WorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { notebooks, isLoading, remove, save } = useNotebooks();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [publicNotebook, setPublicNotebook] = useState<NotebookType | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const isOwner = notebooks.some((n) => n.id === id);
  const notebook = notebooks.find((n) => n.id === id) || publicNotebook;

  useEffect(() => {
    if (!isLoading && !isOwner && !publicNotebook && !isFetching) {
      setIsFetching(true);
      fetch(`/api/notebooks?id=${id}`)
        .then((res) => {
          if (res.ok) return res.json();
          throw new Error();
        })
        .then((data) => {
          setPublicNotebook(data);
          setIsFetching(false);
        })
        .catch(() => setIsFetching(false));
    }
  }, [id, isLoading, isOwner, publicNotebook, isFetching]);

  const handleClone = async () => {
    if (!notebook) return;
    const cloned = {
      ...notebook,
      id: Date.now().toString(36),
      isPublic: false,
      createdAt: new Date().toISOString(),
    };
    const saved = await save(cloned);
    if (saved) {
      toast("Notebook added to your workspace!");
      router.push(`/workspace/${saved.id}`);
    } else {
      toast("Sign in to save this notebook");
    }
  };

  const handleStart = (chapterIdx?: number) => {
    const base = `/game/${id}`;
    if (chapterIdx !== undefined) router.push(`${base}?ch=${chapterIdx}`);
    else router.push(base);
  };

  useEffect(() => {
    if (!isLoading && notebook && searchParams.get("start") === "true") handleStart();
  }, [isLoading, notebook, searchParams, id]);

  const progress = useMemo(() => {
    if (!notebook) return { percent: 0, completedSubs: 0, totalSubs: 0, completedTopics: 0, totalTopics: 0 };
    let completedSubs = 0;
    let totalSubs = 0;
    let completedTopics = 0;
    notebook.topics.forEach((t) => {
      const done = t.completed?.length || 0;
      completedSubs += done;
      totalSubs += t.subtopics.length;
      if (done >= t.subtopics.length && t.subtopics.length > 0) completedTopics++;
    });
    return {
      percent: totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0,
      completedSubs,
      totalSubs,
      completedTopics,
      totalTopics: notebook.topics.length,
    };
  }, [notebook]);

  if (!notebook) return null;
  const game = GAMES.find((g) => g.label === notebook.selectedGame) || GAMES[0];

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this notebook?")) {
      await remove(notebook.id);
      toast("Notebook deleted");
      router.push("/");
    }
  };

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-20">
      <Notebook title={notebook?.title}>
        <NotebookPage title={notebook?.title} side="left">
          <TopicList topics={notebook.topics} onStartChapter={handleStart} />
        </NotebookPage>

        <NotebookPage title="Dashboard" side="right">
          <div className="flex h-full flex-col gap-12 p-4">
            <div className="flex flex-col gap-4">
              <div className="text-[15px] font-bold text-neutral-900">Progress Tracker</div>
              <div className="mb-1 flex items-end gap-2">
                <span className="text-5xl leading-none font-light text-neutral-900">{progress.percent}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className="h-full bg-neutral-600 transition-all duration-1000 ease-in-out"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
              <div className="flex justify-between text-[13px] text-neutral-600">
                <span>
                  {progress.completedTopics} / {progress.totalTopics} Chapters
                </span>
                <span>
                  {progress.completedSubs} / {progress.totalSubs} Topics
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="text-[15px] font-bold text-neutral-900">Controls</div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-300 text-neutral-600">
                    <Keyboard size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium text-neutral-700">W / S</span>
                    <span className="text-[12px] text-neutral-600">Acceleration / Brake</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-300 text-neutral-600">
                    <Car size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium text-neutral-700">A / D</span>
                    <span className="text-[12px] text-neutral-600">Steer at Junctions</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3">
              <button
                onClick={() => handleStart()}
                className="w-full rounded-2xl bg-neutral-900 py-4 text-[15px] font-bold text-white transition-all hover:bg-neutral-800">
                {progress.percent > 0 ? "Resume Training" : "Initialize Engine"}
              </button>
              {isOwner ? (
                <button
                  onClick={handleDelete}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-2 text-[13px] text-neutral-600 transition-colors hover:bg-red-50 hover:text-red-500">
                  <Trash2 size={14} /> Delete Notebook
                </button>
              ) : (
                <button
                  onClick={handleClone}
                  className="w-full rounded-xl bg-neutral-100 py-3.5 text-[14px] font-bold text-neutral-700 transition-colors hover:bg-neutral-200">
                  Add to Workspace
                </button>
              )}
            </div>
          </div>
        </NotebookPage>
      </Notebook>
    </div>
  );
}
