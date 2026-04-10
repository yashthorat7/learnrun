import Link from "next/link";
import { Paperclip, ArrowUp } from "lucide-react";

const presets = ["Quantum Physics basics", "History of Jazz", "How Neural Networks learn", "Python for games"];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="max-w-6xl text-6xl font-semibold tracking-tighter sm:text-8xl">
        Stop studying. <span className="whitespace-nowrap">Start playing.</span>
        <br />
        Master everything.
      </h1>

      <div className="mt-10 flex w-full max-w-4xl flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-4">
        <textarea
          placeholder="What do you want to learn today?"
          rows={3}
          className="w-full resize-none bg-transparent px-2 text-lg outline-none placeholder:text-neutral-400"
        />
        <div className="flex items-center justify-between">
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900">
            <Paperclip size={18} />
          </button>
          <Link
            href="/workspace"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-neutral-800">
            <ArrowUp size={18} />
          </Link>
        </div>
      </div>

      <div className="mt-4 flex w-full max-w-3xl flex-wrap justify-center gap-2 sm:justify-between">
        {presets.map((p) => (
          <button
            key={p}
            className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-500 hover:text-neutral-900">
            {p}
          </button>
        ))}
      </div>

      <Link
        href="https://github.com/yashthorat7"
        target="_blank"
        className="absolute right-0 bottom-0 flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white hover:bg-neutral-100">
        <img src="/github.svg" alt="GitHub" className="h-[18px] w-[18px] opacity-40" />
      </Link>
    </div>
  );
}
