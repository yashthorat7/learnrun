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
import { TopicList } from "@/components/ui/TopicList";
import { Notebook, NotebookPage } from "@/components/ui/Notebook";

export function NotebookPreview({ topics, selectedGame, onGameChange }: Props) {
  return (
    <Notebook title="Curriculum">
      <NotebookPage title="Curriculum" side="left">
        <TopicList topics={topics} compact />
      </NotebookPage>
      <NotebookPage title="Your Game" side="right">
        <div className="grid grid-cols-2 gap-3">
          {GAMES.map((game) => {
            const available = game.label === "Racing";
            return (
              <button
                key={game.label}
                onClick={() => available && onGameChange(game.label)}
                className={`group relative flex aspect-square flex-col items-center justify-between rounded-3xl border p-4 transition-all duration-200 ${
                  selectedGame === game.label ? "border-neutral-200" : "border-neutral-100 hover:bg-neutral-50/50"
                } ${available ? "" : "cursor-default"}`}>
                <div className="flex flex-1 items-center justify-center transition-all duration-200 group-hover:scale-90 group-hover:opacity-0">
                  <game.icon size={44} strokeWidth={1.5} className="text-neutral-400" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {available ? (
                    <p className="line-clamp-4 text-center text-[14px] leading-snug text-neutral-400">
                      {game.description}
                    </p>
                  ) : (
                    <span className="text-[13px] text-neutral-300 italic">coming soon</span>
                  )}
                </div>
                <span className="text-[15px] font-medium text-neutral-500 transition-all duration-200 group-hover:translate-y-1 group-hover:opacity-0">
                  {game.label}
                </span>
              </button>
            );
          })}
        </div>
      </NotebookPage>
    </Notebook>
  );
}
