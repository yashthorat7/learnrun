import { Search } from "lucide-react";

interface FilterBarProps {
  onSearchChange: (query: string) => void;
}

export function FilterBar({ onSearchChange }: FilterBarProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute top-1/2 left-4 -translate-y-1/2 text-neutral-400" size={16} strokeWidth={1.5} />
      <input
        type="text"
        placeholder="Search notebooks..."
        onChange={(e) => onSearchChange(e.target.value)}
        className="h-12 w-full rounded-xl border border-neutral-200 bg-white pr-4 pl-11 text-[15px] transition-all placeholder:text-neutral-400 focus:ring-1 focus:ring-neutral-300 focus:outline-none"
      />
    </div>
  );
}
