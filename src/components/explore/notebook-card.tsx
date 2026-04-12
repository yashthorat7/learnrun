import Link from "next/link";

interface NotebookCardProps {
  id: string;
  title: string;
  selectedGame: string;
}

export function NotebookCard({ id, title, selectedGame }: NotebookCardProps) {
  return (
    <Link
      href={`/workspace/${id}`}
      className="group flex aspect-square flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-4 transition-all duration-300 hover:border-neutral-400 focus:ring-1 focus:ring-neutral-200 focus:outline-none">
      <div className="flex flex-1 items-center justify-center">
        <h3 className="px-2 text-center text-[17px] leading-tight font-bold text-neutral-900">{title}</h3>
      </div>
      <div className="mt-auto w-full text-center">
        <p className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">{selectedGame}</p>
      </div>
    </Link>
  );
}
