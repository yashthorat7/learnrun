"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MoreHorizontal, LucideIcon } from "lucide-react";

interface SidebarItemProps {
  href: string;
  icon: LucideIcon | string;
  label: string;
  show: boolean;
  active?: boolean;
  isNotebook?: boolean;
  onRename?: (name: string) => void;
  onDelete?: () => void;
}

export function SidebarItem({
  href,
  icon: Icon,
  label,
  show,
  active,
  isNotebook,
  onRename,
  onDelete,
}: SidebarItemProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(label);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (renaming) inputRef.current?.focus();
  }, [renaming]);

  const handleRename = () => {
    if (name.trim() && name !== label) onRename?.(name.trim());
    setRenaming(false);
    setMenuOpen(false);
  };

  return (
    <div
      className={`group relative flex h-10 items-center justify-between rounded-xl px-2 transition-colors hover:bg-neutral-100 ${
        active ? "border border-neutral-200 bg-neutral-50 text-neutral-900" : "text-neutral-500"
      }`}>
      <Link href={href} className="flex flex-1 items-center gap-2 overflow-hidden">
        <div className="flex h-6 w-6 shrink-0 items-center justify-center">
          {typeof Icon === "string" ? (
            <span className="text-lg leading-none font-bold uppercase grayscale">{Icon}</span>
          ) : (
            <Icon size={18} strokeWidth={1.5} className="shrink-0" />
          )}
        </div>
        {renaming ? (
          <input
            ref={inputRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => e.key === "Enter" && handleRename()}
            className="w-full bg-transparent text-[13px] font-medium outline-none"
          />
        ) : (
          <span
            className={`text-[13px] font-medium whitespace-nowrap transition-opacity ${show ? "opacity-100" : "opacity-0"}`}>
            {label}
          </span>
        )}
      </Link>

      {isNotebook && show && (
        <div className="relative">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            onMouseLeave={() => setTimeout(() => setMenuOpen(false), 2000)}
            className="hidden h-6 w-6 cursor-pointer items-center justify-center rounded-md text-neutral-400 group-hover:flex hover:bg-neutral-200 hover:text-neutral-900">
            <MoreHorizontal size={14} strokeWidth={1.5} />
          </button>

          {menuOpen && (
            <div className="animate-in fade-in zoom-in-95 absolute top-full right-0 z-50 mt-1 w-24 overflow-hidden rounded-lg border border-neutral-200 bg-white">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setRenaming(true);
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer px-3 py-1.5 text-left text-[11px] font-medium text-neutral-600 hover:bg-neutral-50">
                Rename
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDelete?.();
                  setMenuOpen(false);
                }}
                className="flex w-full cursor-pointer px-3 py-1.5 text-left text-[11px] font-medium text-red-500 hover:bg-red-50">
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
