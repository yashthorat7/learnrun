"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useNotebooks } from "@/lib/use-store";
import { supabase } from "@/lib/supabase/client";

export default function WorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { notebooks, isLoading } = useNotebooks();
  const [finishing, setFinishing] = useState(false);
  const notebook = notebooks.find((n) => n.id === id);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-100 border-t-neutral-900" />
      </div>
    );
  }

  const handleFinish = async () => {
    setFinishing(true);
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session) {
      await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ action: "finish_game" }),
      });
    }
    setFinishing(false);
    router.push("/profile");
  };

  if (!notebook) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <span className="text-[13px] font-medium text-neutral-400">Notebook not found</span>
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
          <div className="h-full w-full animate-pulse rounded-full bg-neutral-300" />
        </div>
        <button
          onClick={handleFinish}
          disabled={finishing}
          className="mt-6 flex h-10 items-center justify-center rounded-xl bg-neutral-900 px-6 text-[13px] font-bold text-white transition-all hover:bg-neutral-800 active:scale-95 disabled:opacity-50">
          {finishing ? "Saving Progress..." : "Finish Game (Gain XP)"}
        </button>
      </div>
    </div>
  );
}
