"use client";

import { useTransition } from "react";

interface DeleteAccountDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteAccountDialog({ open, onClose, onConfirm }: DeleteAccountDialogProps) {
  const [isPending, startTransition] = useTransition();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/5 p-4 backdrop-blur-[2px]"
      onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-in fade-in zoom-in-95 w-full max-w-sm rounded-[24px] border border-neutral-200 bg-white p-6 duration-200">
        <h2 className="mb-2 text-lg font-bold text-neutral-900">Delete Account</h2>
        <p className="mb-6 text-[14px] leading-relaxed text-neutral-500">
          This action is permanent. All your notebooks, progress, and account data will be wiped immediately.
        </p>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => startTransition(onConfirm)}
            disabled={isPending}
            className="flex h-11 w-full items-center justify-center rounded-xl bg-red-500 text-sm font-bold text-white transition-all hover:bg-red-600 active:scale-[0.98] disabled:opacity-50">
            {isPending ? "Deleting..." : "Delete Permanently"}
          </button>
          <button
            onClick={onClose}
            className="flex h-11 w-full items-center justify-center rounded-xl border border-neutral-200 text-sm font-medium text-neutral-600 transition-all hover:bg-neutral-50 active:scale-[0.98]">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
