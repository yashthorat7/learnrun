"use client";

import { useState } from "react";
import { BinderRings } from "./binder-rings";
import { CurriculumPanel } from "./curriculum-panel";
import { GamePanel } from "./game-panel";
import { DEFAULT_TOPICS } from "@/data/notebook";
import { Topic } from "@/lib/types";

interface NotebookProps {
  topics?: Topic[];
  selectedGame?: string;
  onGameChange?: (game: string) => void;
}

export function Notebook({
  topics = DEFAULT_TOPICS,
  selectedGame: initialGame = "Racing",
  onGameChange,
}: NotebookProps) {
  const [game, setGame] = useState(initialGame);

  const handleSelect = (g: string) => {
    setGame(g);
    onGameChange?.(g);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 relative w-full max-w-5xl duration-700">
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3">
        <BinderRings />
        <div className="flex h-[700px] flex-col gap-3 sm:flex-row">
          <CurriculumPanel topics={topics} />
          <GamePanel selectedGame={game} onSelect={handleSelect} />
        </div>
      </div>
    </div>
  );
}
