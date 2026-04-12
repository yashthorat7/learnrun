import { categories } from "@/data/explore";

interface CategoryTabsProps {
  selected: string;
  onChange: (categoryId: string) => void;
}

export function CategoryTabs({ selected, onChange }: CategoryTabsProps) {
  return (
    <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = selected === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-[13px] font-medium transition-all ${
              isActive
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
            }`}>
            <Icon size={14} strokeWidth={1.5} />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
