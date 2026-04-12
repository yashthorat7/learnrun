interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-12 flex items-center justify-center gap-4">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="rounded-xl border border-neutral-200 px-6 py-2.5 text-[13px] font-medium transition-all hover:bg-neutral-50 disabled:opacity-30 disabled:hover:bg-transparent">
        Previous
      </button>
      <span className="text-[13px] font-medium text-neutral-400">
        {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="rounded-xl border border-neutral-200 px-6 py-2.5 text-[13px] font-medium transition-all hover:bg-neutral-50 disabled:opacity-30 disabled:hover:bg-transparent">
        Next
      </button>
    </div>
  );
}
