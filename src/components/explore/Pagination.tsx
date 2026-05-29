import { animations } from "@/lib/utils/animations";
interface Props {
  page: number;
  total: number;
  onChange: (p: number) => void;
}
export function Pagination({ page, total, onChange }: Props) {
  if (total <= 1) return null;
  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className={`rounded-xl border border-neutral-200 px-6 py-2.5 text-[13px] font-medium transition-colors duration-200 hover:bg-neutral-50 disabled:opacity-30 ${animations.scaleOnClick}`}>
        Previous
      </button>
      <span className="text-[13px] font-medium text-neutral-400">
        {page} of {total}
      </span>
      <button
        onClick={() => onChange(Math.min(total, page + 1))}
        disabled={page === total}
        className={`rounded-xl border border-neutral-200 px-6 py-2.5 text-[13px] font-medium transition-colors duration-200 hover:bg-neutral-50 disabled:opacity-30 ${animations.scaleOnClick}`}>
        Next
      </button>
    </div>
  );
}
