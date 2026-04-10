import { Paperclip, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const presets = ["Quantum Physics basics", "History of Jazz", "How Neural Networks learn", "Python for games"];

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="max-w-screen-2xl text-5xl font-semibold tracking-tighter sm:text-8xl lg:text-8xl">
        Stop studying.
        <br className="lg:hidden" /> <span className="whitespace-nowrap">Start playing.</span>
        <br /> Master everything.
      </h1>

      <div className="mt-8 flex w-full max-w-4xl flex-col rounded-[34px] border border-gray-300 bg-white p-4">
        <textarea
          placeholder="What do you want to learn today?"
          className="w-full resize-none bg-transparent px-4 py-2 text-lg outline-none placeholder:text-gray-400"
          rows={3}
        />
        <div className="flex items-center justify-between">
          <button className="flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-900">
            <Paperclip size={20} />
          </button>
          <Link
            href="/workspace"
            className="flex h-10 w-10 cursor-default items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-900">
            <ArrowUp size={20} />
          </Link>
        </div>
      </div>

      <div className="mt-6 flex w-full max-w-3xl flex-wrap justify-center gap-2 sm:justify-between sm:gap-3">
        {presets.map((preset) => (
          <button
            key={preset}
            className="cursor-default rounded-full border border-gray-300 bg-white px-4 py-2 text-xs text-gray-500 transition-colors hover:text-gray-900 sm:px-5 sm:py-2.5 sm:text-sm">
            {preset}
          </button>
        ))}
      </div>

      <Link
        href="https://github.com/yashthorat7"
        target="_blank"
        className="fixed right-6 bottom-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-300 bg-white text-gray-800 transition-all hover:bg-gray-200 hover:text-gray-900">
        <img src="/github.svg" alt="GitHub" className="h-5 w-5 opacity-60" />
      </Link>
    </main>
  );
}
