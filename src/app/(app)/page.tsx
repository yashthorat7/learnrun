"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, RotateCcw, ArrowRight } from "lucide-react";
import { Hero, PromptBox, PresetTags, NotebookPreview } from "@/components/home";
import { useAuth } from "@/components/auth/Provider";
import { useNotebooks } from "@/providers/store-provider";
import { useToast } from "@/components/ui";
import { Notebook } from "@/lib/types";
import { animations } from "@/lib/utils/animations";

export default function Home() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [pending, setPending] = useState<{ text: string; isPublic: boolean } | null>(null);
  const [nb, setNb] = useState<Notebook | null>(null);
  const router = useRouter();
  const { openAuth, isLoggedIn } = useAuth();
  const { save } = useNotebooks();
  const { toast } = useToast();

  const generate = useCallback(
    async (text: string, isPublic: boolean) => {
      setLoading(true);
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: text }),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "Failed to generate");
        }

        const data = await res.json();
        setNb({
          id: Date.now().toString(36),
          title: data.title || text.split(" ").slice(0, 3).join(" "),
          emoji: data.emoji || "📚",
          isPublic,
          prompt: text,
          topics: data.topics || [],
          selectedGame: "Racing",
          createdAt: new Date().toISOString(),
        });
        setShow(true);
      } catch {
        toast("Error generating content");
      } finally {
        setLoading(false);
      }
    },
    [toast]
  );

  const handleSubmit = (text: string, isPublic: boolean) => {
    if (!isLoggedIn) {
      setPending({ text, isPublic });
      openAuth();
      return;
    }
    generate(text, isPublic);
  };

  const handleProceed = async () => {
    if (!nb || loading) return;
    setLoading(true);
    const saved = await save(nb);
    if (saved) {
      toast("Notebook saved");
      router.push(`/game/${saved.id}`);
    } else {
      setLoading(false);
      toast("Failed to save");
    }
  };

  const handleRedo = () => {
    if (!nb) return;
    setShow(false);
    generate(nb.prompt, nb.isPublic);
  };

  useEffect(() => {
    if (isLoggedIn && pending) {
      const p = pending;
      setPending(null);
      generate(p.text, p.isPublic);
    }
  }, [isLoggedIn, pending, generate]);

  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center ${
        !show ? "px-4 text-center" : "w-full overflow-y-auto py-20"
      }`}>
      {!show ? (
        <>
          <Hero />
          <PromptBox value={prompt} onChange={setPrompt} onSubmit={handleSubmit} isLoading={loading} />
          <PresetTags onSelect={setPrompt} />
        </>
      ) : (
        <div className={`${animations.slideUp} flex w-full max-w-5xl flex-col items-center gap-6`}>
          <NotebookPreview
            topics={nb?.topics || []}
            selectedGame={nb?.selectedGame || "Racing"}
            onGameChange={(g) => nb && setNb({ ...nb, selectedGame: g })}
          />
          <div
            className={`flex w-full items-center justify-between ${loading ? "pointer-events-none opacity-50" : ""}`}>
            <button
              onClick={() => setShow(false)}
              className={`flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-50 ${animations.scaleOnClick}`}>
              <ArrowLeft size={16} strokeWidth={1.5} /> Back
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRedo}
                className={`flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-50 ${animations.scaleOnClick}`}>
                <RotateCcw size={16} strokeWidth={1.5} /> Redo
              </button>
              <button
                onClick={handleProceed}
                className={`flex h-10 items-center gap-2 rounded-xl bg-neutral-900 px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 ${animations.scaleOnClick}`}>
                {loading ? "Saving..." : "Proceed"} <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
      <Link
        href="https://github.com/yashthorat7"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 bottom-6 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-300 bg-white transition-[background-color,transform] duration-150 ease-linear hover:bg-neutral-50 active:scale-98">
        <Image src="/github.svg" alt="GitHub" width={18} height={18} className="opacity-40" />
      </Link>
    </div>
  );
}
