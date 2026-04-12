import Link from "next/link";
import { Search } from "lucide-react";

export function EmptyState({ searchQuery }: { searchQuery?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="mb-6 rounded-full bg-neutral-100 p-6">
        <Search size={32} strokeWidth={1.5} className="text-neutral-400" />
      </div>
      <h3 className="mb-2 text-[20px] font-bold text-neutral-900">
        {searchQuery ? "No notebooks found" : "No notebooks yet"}
      </h3>
      <p className="mb-6 max-w-md text-center text-[15px] text-neutral-500">
        {searchQuery
          ? `We couldn't find any notebooks matching "${searchQuery}". Try a different search term.`
          : "Start creating your first notebook to see it here."}
      </p>
      {!searchQuery && (
        <Link href="/">
          <button className="rounded-full bg-neutral-900 px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800">
            Create Notebook
          </button>
        </Link>
      )}
    </div>
  );
}
