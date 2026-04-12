import { Search } from "lucide-react";
import { useState } from "react";

interface FilterBarProps {
  onSearchChange: (query: string) => void;
}

export function FilterBar({ onSearchChange }: FilterBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <input
        type="text"
        value={query}
        placeholder="Search notebooks..."
        onChange={(e) => setQuery(e.target.value)}
        className="h-12 w-full rounded-2xl border border-neutral-200 bg-white pr-12 pl-4 text-[15px] transition-all placeholder:text-neutral-400 focus:border-neutral-300 focus:outline-none"
      />
      <button
        type="submit"
        className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl bg-neutral-900 text-white transition-colors hover:bg-neutral-800">
        <Search size={18} strokeWidth={1.5} />
      </button>
    </form>
  );
}
