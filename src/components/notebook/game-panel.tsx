"use client";

import { GAMES } from "@/data/notebook";

interface GamePanelProps {
  selectedGame: string;
  onSelect: (game: string) => void;
}

export function GamePanel({ selectedGame, onSelect }: GamePanelProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <div className="py-4 pr-4 pl-12 text-center text-[20px] font-bold text-neutral-900">Your Game</div>
      <div className="flex-1 overflow-y-auto pt-0 pr-4 pb-4 pl-12">
        <div className="grid grid-cols-2 gap-3">
          {GAMES.map((game) => (
            <button
              key={game.label}
              onClick={() => onSelect(game.label)}
              className={`group relative flex aspect-square flex-col items-center justify-between rounded-2xl border p-4 transition-all ${
                selectedGame === game.label ? "border-neutral-200" : "border-neutral-100 hover:bg-neutral-50/50"
              }`}>
              <div className="flex flex-1 items-center justify-center transition-all duration-300 group-hover:scale-90 group-hover:opacity-0">
                <game.icon size={44} strokeWidth={1.5} className="text-neutral-400" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center p-4 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100">
                <p className="line-clamp-4 overflow-hidden text-center text-[14px] leading-snug text-neutral-400">
                  {game.description}
                </p>
              </div>
              <span className="text-[15px] font-medium text-neutral-500 transition-all duration-300 group-hover:translate-y-1 group-hover:opacity-0">
                {game.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
