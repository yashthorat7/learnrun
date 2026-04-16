import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProgressHUDProps {
  notebookId: string;
  mcqRemaining: number;
  mcqTotal: number;
}

export function ProgressHUD({ notebookId, mcqRemaining, mcqTotal }: ProgressHUDProps) {
  const router = useRouter();
  const answered = mcqTotal - mcqRemaining;
  return (
    <div className="pointer-events-auto absolute bottom-8 left-8 z-50 flex flex-col gap-2">
      <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white/90 p-1.5 shadow-sm backdrop-blur-sm">
        <button
          onClick={() => router.push(`/workspace/${notebookId}`)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-50">
          <ArrowLeft size={16} strokeWidth={1.5} />
        </button>
        <div className="h-4 w-px bg-neutral-200" />
        <span className="px-2 text-[12px] font-bold text-neutral-800 tabular-nums">
          {answered} / {mcqTotal}
        </span>
      </div>
    </div>
  );
}
