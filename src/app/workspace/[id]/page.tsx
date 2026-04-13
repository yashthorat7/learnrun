"use client";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Play, Trash2 } from "lucide-react";
import { useNotebooks } from "@/providers/store-provider";
import { GAMES } from "@/lib/constants/games";
import { useToast } from "@/components/ui";
import { animations } from "@/lib/utils/animations";
const BINDER_RINGS = [0, 1, 2];
export default function WorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { notebooks, isLoading, remove } = useNotebooks();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [active, setActive] = useState<number | null>(0);
  const notebook = notebooks.find((n) => n.id === id);
  const handleStart = () => router.push(`/workspace/${id}/game`);

  useEffect(() => {
    if (!isLoading && notebook && searchParams.get("start") === "true") {
      handleStart();
    }
  }, [isLoading, notebook, searchParams, id]);

  if (!notebook) return null;
  const game = GAMES.find((g) => g.label === notebook.selectedGame) || GAMES[0];
  const progress = Math.floor(Math.random() * 60) + 10;

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this notebook?")) {
      await remove(notebook.id);
      toast("Notebook deleted");
      router.push("/");
    }
  };
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center overflow-y-auto py-20">
      <div className={`${animations.slideUp} flex w-full max-w-5xl flex-col items-center gap-6`}>
        <div className="relative w-full max-w-5xl">
          <div className="relative overflow-hidden rounded-4xl border border-neutral-200 bg-white p-3">
            <div className="absolute inset-y-0 left-1/2 z-20 hidden -translate-x-1/2 flex-col justify-between py-12 sm:flex">
              {BINDER_RINGS.map((i) => (
                <div key={i} className="relative flex items-center justify-center">
                  <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
                  <div className="z-10 -mx-3 h-2.5 w-14 rounded-full bg-neutral-200" />
                  <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-12 sm:hidden">
              {BINDER_RINGS.map((i) => (
                <div key={i} className="relative flex flex-col items-center justify-center">
                  <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
                  <div className="z-10 -my-3 h-14 w-2.5 rounded-full bg-neutral-200" />
                  <div className="h-4 w-4 shrink-0 rounded-full bg-neutral-500" />
                </div>
              ))}
            </div>
            <div className="flex h-[700px] flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white">
                <div className="flex items-center justify-center gap-2 py-4 pr-12 pl-4 text-center text-[20px] font-bold text-neutral-900">
                  <span className="shrink-0">{notebook.emoji}</span>
                  <span className="truncate">{notebook.title}</span>
                </div>
                <div className="hide-scrollbar flex-1 overflow-y-auto pr-12 pb-4 pl-4">
                  <div className="flex flex-col gap-2">
                    {notebook.topics.map((topic, i) => (
                      <div key={topic.title} className="overflow-hidden rounded-2xl border border-neutral-100">
                        <button
                          onClick={() => setActive(active === i ? null : i)}
                          className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors duration-200 hover:bg-neutral-50/50">
                          <span className="truncate pr-4 text-[15px] font-medium text-neutral-700">{topic.title}</span>
                          <ChevronDown
                            size={16}
                            strokeWidth={1.5}
                            className={`shrink-0 text-neutral-300 transition-transform duration-200 ${active === i ? "rotate-180" : ""}`}
                          />
                        </button>
                        <div className={`overflow-hidden transition-all duration-200 ${active === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                          <ul className="flex flex-col gap-1.5 px-4 pt-1 pb-4">
                            {topic.subtopics.map((sub) => (
                              <li key={sub} className="flex items-center gap-2 text-[14px] text-neutral-400">
                                <span className="h-1 w-1 shrink-0 rounded-full bg-neutral-300" />
                                {sub}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white">
                <div className="py-4 pr-4 pl-12 text-center text-[20px] font-bold text-neutral-900">Progress</div>
                <div className="hide-scrollbar flex flex-1 flex-col items-center justify-center gap-8 pr-4 pb-4 pl-12">
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-neutral-200">
                      <game.icon size={40} strokeWidth={1.5} className="text-neutral-400" />
                    </div>
                    <span className="text-[18px] font-bold text-neutral-900">{game.label}</span>
                    <p className="max-w-[200px] text-center text-[14px] text-neutral-400">{game.description}</p>
                  </div>
                  <div className="w-full max-w-[240px]">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[12px] font-medium text-neutral-400">Progress</span>
                      <span className="text-[12px] font-bold text-neutral-600">{progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                      <div className="h-full rounded-full bg-neutral-400 transition-all duration-500" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-8 text-center">
                    <div>
                      <div className="text-[20px] font-bold text-neutral-900">{Math.floor(progress / 10)}</div>
                      <div className="text-[11px] font-medium text-neutral-400">Lessons</div>
                    </div>
                    <div className="h-8 w-px bg-neutral-100" />
                    <div>
                      <div className="text-[20px] font-bold text-neutral-900">{progress * 5}</div>
                      <div className="text-[11px] font-medium text-neutral-400">XP Earned</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full items-center justify-between px-2">
          <button
            onClick={handleDelete}
            className={`flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-[14px] font-medium text-neutral-400 transition-all duration-200 hover:border-red-200 hover:text-red-500 ${animations.scaleOnClick}`}>
            <Trash2 size={18} strokeWidth={1.5} />
            Delete
          </button>
          <button
            onClick={handleStart}
            className={`flex h-10 items-center gap-2 rounded-xl bg-neutral-900 px-4 text-[14px] font-bold text-white transition-all duration-200 hover:bg-neutral-800 ${animations.scaleOnClick}`}>
            <Play size={18} strokeWidth={2} />
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}
