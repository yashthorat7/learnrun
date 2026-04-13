import Link from "next/link";
import { Card } from "@/components/ui";
interface Props {
  id: string;
  title: string;
  selectedGame: string;
}
export function NotebookCard({ id, title, selectedGame }: Props) {
  return (
    <Link href={`/workspace/${id}`}>
      <Card className="group flex aspect-square flex-col items-center justify-center p-4 transition-colors duration-200 hover:border-neutral-400">
        <div className="flex flex-1 items-center justify-center">
          <h3 className="px-2 text-center text-[17px] leading-tight font-bold text-neutral-900">{title}</h3>
        </div>
        <p className="mt-auto text-[10px] font-bold text-neutral-400 uppercase">{selectedGame}</p>
      </Card>
    </Link>
  );
}
