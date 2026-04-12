"use client";

import { useState } from "react";
import { LogOut, Trash2, Share2 } from "lucide-react";
import { useUser, useNotebooks } from "@/lib/use-store";
import { useToast } from "@/lib/toast";
import { DeleteAccountDialog } from "./delete-account-dialog";

export function ProfileActions() {
  const { user, logout, deleteAccount } = useUser();
  const { notebooks } = useNotebooks();
  const { toast } = useToast();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleShare = () => {
    if (!user.email) return;
    const prefix = user.email.split("@")[0];
    navigator.clipboard.writeText(`learnrun.com/u/${prefix}`);
    toast("Profile link copied");
  };

  const handleSignOut = () => {
    logout();
    toast("Signed out");
    window.location.href = "/";
  };

  const handleConfirmDelete = () => {
    deleteAccount();
    toast("Account deleted");
    window.location.href = "/";
  };

  const handleDeleteClick = () => setDeleteOpen(true);

  return (
    <div className="flex h-full flex-col gap-3 text-left">
      <div className="flex flex-1 flex-col rounded-2xl border border-neutral-200 bg-white p-4">
        <h2 className="mb-4 text-[10px] font-bold tracking-widest text-neutral-400 uppercase">Recent Notebooks</h2>
        <div className="space-y-3">
          {notebooks.length === 0 ? (
            <span className="text-sm text-neutral-300">No notebooks yet</span>
          ) : (
            notebooks.slice(0, 4).map((nb) => (
              <div key={nb.id} className="group flex cursor-pointer items-center justify-between text-left">
                <span className="line-clamp-1 text-sm font-medium text-neutral-600 group-hover:text-neutral-900">
                  {nb.emoji} {nb.title}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="flex flex-col gap-2 p-4">
          <button
            onClick={handleShare}
            className="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-600 transition-all hover:bg-neutral-50 active:scale-95">
            <Share2 size={16} strokeWidth={1.5} />
            Share Profile
          </button>
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-600 transition-all hover:bg-neutral-50 active:scale-95">
            <LogOut size={16} strokeWidth={1.5} />
            Sign Out
          </button>
          <button
            onClick={handleDeleteClick}
            className="flex w-full items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-red-500/70 transition-all hover:bg-red-50/50 hover:text-red-500 active:scale-95">
            <Trash2 size={16} strokeWidth={1.5} />
            Delete Account
          </button>
        </div>
        {user.joinedDate && (
          <div className="border-t border-neutral-100 bg-neutral-50/50 p-3 text-center">
            <span className="text-[10px] font-bold tracking-widest text-neutral-300 uppercase">
              Joined {new Date(user.joinedDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </span>
          </div>
        )}
      </div>

      <DeleteAccountDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} onConfirm={handleConfirmDelete} />
    </div>
  );
}
