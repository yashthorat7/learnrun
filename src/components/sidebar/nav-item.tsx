"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MoreHorizontal, LucideIcon } from "lucide-react";
import { useContextMenu } from "@/components/ui";
interface Props {
  href: string;
  icon: LucideIcon | string;
  label: string;
  expanded: boolean;
  active?: boolean;
  notebook?: boolean;
  onRename?: (name: string) => void;
  onDelete?: () => void;
}
export function NavItem({ href, icon: Icon, label, expanded, active, notebook, onRename, onDelete }: Props) {
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(label);
  const inputRef = useRef<HTMLInputElement>(null);
  const { open } = useContextMenu();
  useEffect(() => {
    if (renaming) inputRef.current?.focus();
  }, [renaming]);
  const handleRename = () => {
    if (name.trim() && name !== label) onRename?.(name.trim());
    setRenaming(false);
  };
  const handleMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    open(href, e.clientX, e.clientY, [
      { label: "Rename", onClick: () => setRenaming(true) },
      { label: "Delete", onClick: () => onDelete?.(), danger: true },
    ]);
  };
  return (
    <div
      className={`group relative flex h-10 items-center justify-between rounded-xl px-2 transition-colors duration-200 hover:bg-neutral-50 ${
        active
          ? "border border-neutral-200 bg-neutral-50 text-neutral-900"
          : "border border-transparent text-neutral-500"
      }`}>
      {renaming ? (
        <div className="flex flex-1 items-center gap-2 overflow-hidden" onClick={(e) => e.stopPropagation()}>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center">
            {typeof Icon === "string" ? (
              <span className="text-lg leading-none font-bold uppercase grayscale">{Icon}</span>
            ) : (
              <Icon size={18} strokeWidth={1.5} className="shrink-0" />
            )}
          </div>
          <input
            ref={inputRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => e.key === "Enter" && handleRename()}
            className="w-full bg-transparent text-[13px] font-medium text-inherit outline-none"
          />
        </div>
      ) : (
        <Link href={href} className="flex h-full flex-1 items-center gap-2 overflow-hidden outline-none">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center">
            {typeof Icon === "string" ? (
              <span className="text-lg leading-none font-bold uppercase grayscale">{Icon}</span>
            ) : (
              <Icon size={18} strokeWidth={1.5} className="shrink-0" />
            )}
          </div>
          <span
            className={`text-[13px] font-medium whitespace-nowrap transition-opacity duration-200 ${expanded ? "opacity-100" : "opacity-0"}`}>
            {label}
          </span>
        </Link>
      )}
      {notebook && expanded && (
        <button
          onClick={handleMenu}
          className="hidden h-6 w-6 items-center justify-center rounded-md text-neutral-400 group-hover:flex hover:bg-neutral-200 hover:text-neutral-900">
          <MoreHorizontal size={14} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}
