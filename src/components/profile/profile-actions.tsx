import { userData, recentNotebooks } from "@/data/profile";
import { LogOut, Trash2 } from "lucide-react";

export function ProfileActions() {
  return (
    <div className="flex h-full flex-col gap-4 text-left">
      <div className="flex flex-1 flex-col rounded-3xl border border-neutral-200 bg-white p-4">
        <h2 className="mb-4 text-[10px] font-bold tracking-widest text-neutral-400 uppercase">Recent Notebooks</h2>
        <div className="space-y-3">
          {recentNotebooks.slice(0, 4).map((nb) => (
            <div key={nb.id} className="group flex cursor-pointer items-center justify-between text-left">
              <span className="line-clamp-1 text-sm font-medium text-neutral-600 group-hover:text-neutral-900">
                {nb.title}
              </span>
              <span className="ml-2 shrink-0 text-[10px] font-bold text-neutral-300 uppercase">2d ago</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white">
        <div className="flex flex-col gap-2.5 p-5">
          <button className="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-600 transition-all hover:bg-neutral-50 active:scale-95">
            <LogOut size={16} strokeWidth={1.5} />
            Sign Out
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-red-500/70 transition-all hover:bg-red-50/50 hover:text-red-500 active:scale-95">
            <Trash2 size={16} strokeWidth={1.5} />
            Delete Account
          </button>
        </div>
        <div className="border-t border-neutral-100 bg-neutral-50/50 p-3 text-center">
          <span className="text-[10px] font-bold tracking-widest text-neutral-300 uppercase">
            Joined {new Date(userData.joinedDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </span>
        </div>
      </div>
    </div>
  );
}
