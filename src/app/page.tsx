"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Notebook } from "@/components/notebook";
import { Hero, PromptBox, PresetTags, NotebookControls } from "@/components/home";
import { useAuth } from "@/lib/auth";
import { useNotebooks } from "@/lib/use-store";
import { useToast } from "@/lib/toast";
import { Notebook as NotebookType } from "@/lib/types";
import { DEFAULT_TOPICS } from "@/data/notebook";

export default function Home() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<{ text: string; isPublic: boolean } | null>(null);
  const [generatedNb, setGeneratedNb] = useState<NotebookType | null>(null);
  const router = useRouter();
  const { openAuth, isLoggedIn } = useAuth();
  const { save } = useNotebooks();
  const { toast } = useToast();

  const doGenerate = async (prompt: string, isPublic: boolean) => {
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    setGeneratedNb({
      id: Date.now().toString(36),
      title: data.title || prompt.split(" ").slice(0, 3).join(" "),
      emoji: data.emoji || "📚",
      isPublic,
      prompt,
      topics: data.topics || DEFAULT_TOPICS,
      selectedGame: "Racing",
      games: ["Racing", "Flashcards", "Quiz"],
      createdAt: new Date().toISOString(),
    });
    setLoading(false);
    setShow(true);
  };

  const handleSubmit = (prompt: string, isPublic: boolean) => {
    if (!isLoggedIn) {
      setPendingPrompt({ text: prompt, isPublic });
      openAuth();
      return;
    }
    doGenerate(prompt, isPublic);
  };

  const handleProceed = () => {
    if (!generatedNb) return;
    save(generatedNb);
    toast("Notebook saved");
    router.push(`/workspace/${generatedNb.id}`);
  };

  const handleRedo = () => {
    if (!generatedNb) return;
    setShow(false);
    doGenerate(generatedNb.prompt, generatedNb.isPublic);
  };

  useEffect(() => {
    if (isLoggedIn && pendingPrompt) {
      const p = pendingPrompt;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPendingPrompt(null);
      doGenerate(p.text, p.isPublic);
    }
  }, [isLoggedIn, pendingPrompt]);

  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center ${!show ? "px-4 text-center" : "w-full overflow-y-auto py-20"}`}>
      {!show ? (
        <>
          <Hero />
          <PromptBox onSubmit={handleSubmit} isLoading={loading} />
          <PresetTags onSelect={(p) => handleSubmit(p, true)} />
        </>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-8 flex w-full max-w-5xl flex-col items-center gap-6 duration-700">
          <Notebook topics={generatedNb?.topics} selectedGame={generatedNb?.selectedGame} />
          <NotebookControls onBack={() => setShow(false)} onRedo={handleRedo} onProceed={handleProceed} />
        </div>
      )}

      <Link
        href="https://github.com/yashthorat7"
        target="_blank"
        className="fixed right-6 bottom-6 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/github.svg" alt="GitHub" className="h-[18px] w-[18px] opacity-40" />
      </Link>
    </div>
  );
}
