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
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${animations.zoomIn} overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl`}>
        {children}
      </div>
    </div>
  );
}
