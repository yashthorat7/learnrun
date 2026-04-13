import { presets } from "@/lib/constants/presets";
export function PresetTags({ onSelect }: { onSelect: (p: string) => void }) {
  return (
    <div className="mt-4 mb-16 flex w-full max-w-3xl flex-wrap justify-center gap-2 px-4">
      {presets.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          className="rounded-full border border-neutral-200 bg-white/60 px-4 py-2 text-sm text-neutral-500 transition-colors duration-200 hover:text-neutral-900">
          {p}
        </button>
      ))}
    </div>
  );
}
