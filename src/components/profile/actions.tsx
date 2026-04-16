"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Trash2, Share2 } from "lucide-react";
import { useUser, useNotebooks } from "@/providers/store-provider";
import { Modal, Card, useToast } from "@/components/ui";
function ActionBtn({
  icon: Icon,
  label,
  onClick,
  danger,
}: {
  icon: any;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl border border-neutral-200 px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
        danger ? "text-red-500/70 hover:bg-red-50/50 hover:text-red-500" : "text-neutral-600 hover:bg-neutral-50"
      }`}>
      <Icon size={16} strokeWidth={1.5} />
      {label}
    </button>
  );
}
export function ProfileActions() {
  const { user, logout, deleteAccount } = useUser();
  const { notebooks } = useNotebooks();
  const { toast } = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const router = useRouter();
  const handleShare = () => {
    if (!user.email) return;
    navigator.clipboard.writeText(`learnrun.com/u/${user.email.split("@")[0]}`);
    toast("Profile link copied");
  };
  const handleSignOut = async () => {
    await logout();
    toast("Signed out");
    router.push("/");
  };
  const handleDelete = async () => {
    await deleteAccount();
    toast("Account deleted");
    router.push("/");
  };
  return (
    <div className="flex h-full flex-col gap-3">
      <Card className="flex flex-1 flex-col p-4 shadow-sm transition-all hover:border-neutral-300">
        <h2 className="mb-4 text-[13px] font-bold text-neutral-900">Recent Notebooks</h2>
        <div className="space-y-3">
          {notebooks.slice(0, 4).map((nb) => (
            <div key={nb.id} className="group flex items-center text-left">
              <span className="line-clamp-1 text-[13px] font-medium text-neutral-500 transition-colors duration-200 group-hover:text-neutral-900">
                {nb.emoji} {nb.title}
              </span>
            </div>
          ))}
        </div>
      </Card>
      <Card className="flex flex-col shadow-sm transition-all hover:border-neutral-300">
        <div className="flex flex-col gap-2 p-4">
          <ActionBtn icon={Share2} label="Share Profile" onClick={handleShare} />
          <ActionBtn icon={LogOut} label="Sign Out" onClick={handleSignOut} />
          <ActionBtn icon={Trash2} label="Delete Account" onClick={() => setConfirmDelete(true)} danger />
        </div>
        {user.joinedDate && (
          <div className="border-t border-neutral-100 bg-neutral-50/50 p-3 text-center">
            <span className="text-[12px] font-medium text-neutral-400">
              Member since {new Date(user.joinedDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </span>
          </div>
        )}
      </Card>
      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)}>
        <h2 className="mb-2 text-lg font-bold text-neutral-900">Delete Account</h2>
        <p className="mb-6 text-[14px] leading-relaxed text-neutral-500">
          This action is permanent. All data will be wiped immediately.
        </p>
        <button
          onClick={handleDelete}
          className="flex h-11 w-full items-center justify-center rounded-xl bg-red-500 text-sm font-bold text-white transition-colors duration-200 hover:bg-red-600 active:scale-[0.98]">
          Delete Permanently
        </button>
        <button
          onClick={() => setConfirmDelete(false)}
          className="mt-2 flex h-11 w-full items-center justify-center rounded-xl border border-neutral-200 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:bg-neutral-50 active:scale-[0.98]">
          Cancel
        </button>
      </Modal>
    </div>
  );
}
