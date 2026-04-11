import { presets } from "@/data/home";

export function PresetTags() {
  return (
    <div className="mt-4 mb-16 flex w-full max-w-3xl flex-wrap justify-center px-4 sm:justify-between">
      {presets.map((p) => (
        <button
          key={p}
          className="cursor-pointer rounded-full border border-neutral-200 bg-white/60 px-4 py-2 text-sm text-neutral-500 hover:text-neutral-900">
          {p}
        </button>
      ))}
    </div>
  );
}
