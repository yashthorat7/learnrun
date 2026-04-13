import { Search } from "lucide-react";
import { useState } from "react";
import { animations } from "@/lib/utils/animations";
export function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(query);
      }}
      className="relative w-full max-w-lg">
      <input
        type="text"
        value={query}
        placeholder="Search notebooks..."
        onChange={(e) => setQuery(e.target.value)}
        className="h-12 w-full rounded-2xl border border-neutral-200 bg-white pr-12 pl-4 text-[15px] transition-colors duration-200 placeholder:text-neutral-400 focus:border-neutral-300 focus:outline-none"
      />
      <button
        type="submit"
        className={`absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-neutral-900 text-white transition-colors duration-200 hover:bg-neutral-800 ${animations.scaleOnClick}`}>
        <Search size={18} strokeWidth={1.5} />
      </button>
    </form>
  );
}
