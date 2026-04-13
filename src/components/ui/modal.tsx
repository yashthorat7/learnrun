"use client";
import { ReactNode } from "react";
import { animations } from "@/lib/utils/animations";
interface Props {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}
export function Modal({ open, onClose, children }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/20" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${animations.zoomIn} w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-6`}>
        {children}
      </div>
    </div>
  );
}
