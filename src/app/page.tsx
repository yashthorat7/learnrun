"use client";

import { useState } from "react";
import Link from "next/link";
import { Notebook } from "@/components/notebook";
import { Hero, PromptBox, PresetTags, NotebookControls } from "@/components/home";

export default function Home() {
  const [show, setShow] = useState(false);

  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center ${!show ? "px-6 text-center" : "w-full overflow-y-auto py-20"}`}>
      {!show ? (
        <>
          <Hero />
          <PromptBox onSubmit={() => setShow(true)} />
          <PresetTags />
        </>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-8 flex w-full max-w-5xl flex-col items-center gap-8 duration-700">
          <Notebook />
          <NotebookControls onBack={() => setShow(false)} />
        </div>
      )}

      <Link
        href="https://github.com/yashthorat7"
        target="_blank"
        className="fixed right-6 bottom-6 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-100">
        <img src="/github.svg" alt="GitHub" className="h-[18px] w-[18px] opacity-40" />
      </Link>
    </div>
  );
}
