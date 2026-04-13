"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Trophy } from "lucide-react";
import { useNotebooks } from "@/providers/store-provider";
import { supabase } from "@/lib/supabase/client";
import { GAMES } from "@/lib/constants/games";
import { animations } from "@/lib/utils/animations";
export default function GamePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { notebooks } = useNotebooks();
  const [finishing, setFinishing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const notebook = notebooks.find((n) => n.id === id);
  if (!notebook) return null;
  const game = GAMES.find((g) => g.label === notebook.selectedGame) || GAMES[0];
  const handleFinish = async () => {
    setFinishing(true);
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ action: "finish_game" }),
      });
      setCompleted(true);
      setTimeout(() => router.push("/profile"), 2000);
    } else {
      setFinishing(false);
    }
  };
  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="flex items-center justify-between border-b border-neutral-100 bg-white/80 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 transition-colors hover:bg-neutral-50 ${animations.scaleOnClick}`}>
            <ArrowLeft size={18} className="text-neutral-500" />
          </button>
          <div>
            <h1 className="text-[15px] font-bold text-neutral-900">{notebook.title}</h1>
            <p className="text-[12px] text-neutral-400">{game.label} Mode</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden h-1.5 w-32 overflow-hidden rounded-full bg-neutral-100 sm:block">
            <div className="h-full w-2/3 bg-neutral-900 transition-all duration-1000" />
          </div>
          <span className="text-[12px] font-bold text-neutral-600">66%</span>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center p-6">
        <div className={`${animations.zoomIn} flex w-full max-w-4xl flex-col items-center gap-12 text-center`}>
          {!completed ? (
            <>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[48px] bg-neutral-50" />
                <div className="relative flex h-32 w-32 items-center justify-center rounded-[40px] border border-neutral-200 bg-white shadow-sm">
                  <game.icon size={56} strokeWidth={1.5} className="text-neutral-900" />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-[14px] font-bold tracking-widest text-neutral-300 uppercase">Active Lesson</span>
                <h2 className="text-[32px] font-extrabold tracking-tight text-neutral-900 sm:text-[48px]">
                  {notebook.topics[0]?.title || "Intro to " + notebook.title}
                </h2>
                <p className="mx-auto max-w-xl text-[16px] leading-relaxed text-neutral-400">
                  Master the fundamentals of {notebook.title.toLowerCase()} through this interactive {game.label.toLowerCase()} session.
                </p>
              </div>
              <button
                onClick={handleFinish}
                disabled={finishing}
                className={`group flex h-14 items-center gap-3 rounded-2xl bg-neutral-900 px-10 text-[16px] font-bold text-white transition-all hover:bg-neutral-800 disabled:opacity-50 ${animations.scaleOnClick}`}>
                {finishing ? "Finishing..." : "Finish Lesson"}
                <CheckCircle2 size={20} className="transition-transform group-hover:scale-110" />
              </button>
            </>
          ) : (
            <div className={`${animations.slideUp} flex flex-col items-center gap-6`}>
              <div className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-neutral-900 text-white">
                <Trophy size={48} />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-[28px] font-bold text-neutral-900">Lesson Complete!</h2>
                <p className="text-neutral-400">Updating your profile and earning XP...</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex h-12 items-center justify-center gap-8 border-t border-neutral-50 px-6 text-[11px] font-bold tracking-widest text-neutral-200 uppercase">
        <span>Strategy</span>
        <div className="h-1 w-1 rounded-full bg-neutral-100" />
        <span>Focus</span>
        <div className="h-1 w-1 rounded-full bg-neutral-100" />
        <span>Growth</span>
      </div>
    </div>
  );
}
