"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GAMES } from "@/lib/constants/games";
import { Topic } from "@/lib/types";
const BINDER_RINGS = [0, 1, 2];
interface Props {
  topics: Topic[];
  selectedGame: string;
  onGameChange: (game: string) => void;
}
export function NotebookPreview({ topics, selectedGame, onGameChange }: Props) {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="relative w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3">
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
            <div className="py-4 pr-12 pl-4 text-center text-[20px] font-bold text-neutral-900">Curriculum</div>
            <div className="hide-scrollbar flex-1 overflow-y-auto pr-12 pb-4 pl-4">
              <div className="flex flex-col gap-2">
                {topics.map((topic, i) => (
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
            <div className="py-4 pr-4 pl-12 text-center text-[20px] font-bold text-neutral-900">Your Game</div>
            <div className="hide-scrollbar flex-1 overflow-y-auto pr-4 pb-4 pl-12">
              <div className="grid grid-cols-2 gap-3">
                {GAMES.map((game) => (
                  <button
                    key={game.label}
                    onClick={() => onGameChange(game.label)}
                    className={`group relative flex aspect-square flex-col items-center justify-between rounded-3xl border p-4 transition-all duration-200 ${
                      selectedGame === game.label ? "border-neutral-200" : "border-neutral-100 hover:bg-neutral-50/50"
                    }`}>
                    <div className="flex flex-1 items-center justify-center transition-all duration-200 group-hover:scale-90 group-hover:opacity-0">
                      <game.icon size={44} strokeWidth={1.5} className="text-neutral-400" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <p className="line-clamp-4 text-center text-[14px] leading-snug text-neutral-400">{game.description}</p>
                    </div>
                    <span className="text-[15px] font-medium text-neutral-500 transition-all duration-200 group-hover:translate-y-1 group-hover:opacity-0">
                      {game.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
