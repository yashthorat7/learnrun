"use client";

import { useParams } from "next/navigation";
import { useNotebooks } from "@/lib/use-store";

export default function WorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const { notebooks } = useNotebooks();
  const notebook = notebooks.find((n) => n.id === id);

  if (!notebook) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <span className="text-sm font-medium text-neutral-400">Notebook not found</span>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white">
      <span className="mb-2 text-4xl">{notebook.emoji}</span>
      <h1 className="mb-1 text-xl font-bold text-neutral-900">{notebook.title}</h1>
      <p className="text-sm text-neutral-400">{notebook.selectedGame}</p>
      <div className="mt-8 flex flex-col items-center gap-1">
        <span className="text-[10px] font-bold tracking-widest text-neutral-300 uppercase">Game Loading</span>
        <div className="h-1 w-24 overflow-hidden rounded-full bg-neutral-100">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-neutral-300" />
        </div>
      </div>
    </div>
  );
}
