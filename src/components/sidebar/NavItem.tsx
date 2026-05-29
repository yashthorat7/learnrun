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
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [name, setName] = useState(label);
  const inputRef = useRef<HTMLInputElement>(null);
  const { open } = useContextMenu();
  useEffect(() => {
    if (renaming) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [renaming]);
  const handleRename = () => {
    if (name.trim() && name !== label) onRename?.(name.trim());
    setRenaming(false);
  };
  const handleMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    open(href, e.clientX, e.clientY, [
      { label: "rename", onClick: () => setRenaming(true) },
      { label: "delete", onClick: () => setConfirmingDelete(true), danger: true },
    ]);
  };
  return (
    <div
      className={`group duration-slow active:duration-fast relative flex h-10 items-center justify-between rounded-xl px-2 transition-[background-color,border-color,transform] ease-linear hover:bg-zinc-100 active:scale-98 ${
        active ? "border border-zinc-300 bg-zinc-100 text-zinc-900" : "border border-transparent text-zinc-900"
      }`}>
      {confirmingDelete ? (
        <div className="flex flex-1 items-center justify-between" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-2 overflow-hidden opacity-100">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center opacity-100">
              {typeof Icon === "string" ? (
                <span className="text-lg leading-none font-semibold opacity-100">{Icon}</span>
              ) : (
                <Icon size={18} strokeWidth={1.5} className="shrink-0 text-zinc-600" />
              )}
            </div>
            <span className="text-base leading-tight font-semibold whitespace-nowrap text-red-500">delete?</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onDelete?.();
                setConfirmingDelete(false);
              }}
              className="duration-slow flex h-6 w-6 items-center justify-center rounded-xl font-bold text-emerald-600 transition-colors ease-linear hover:bg-emerald-50">
              ✓
            </button>
            <button
              onClick={() => setConfirmingDelete(false)}
              className="duration-slow flex h-6 w-6 items-center justify-center rounded-xl font-bold text-zinc-600 transition-colors ease-linear hover:bg-zinc-200">
              ×
            </button>
          </div>
        </div>
      ) : renaming ? (
        <div
          className="flex flex-1 items-center gap-2 overflow-hidden opacity-100"
          onClick={(e) => e.stopPropagation()}>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center opacity-100">
            {typeof Icon === "string" ? (
              <span className="text-lg leading-none font-semibold opacity-100">{Icon}</span>
            ) : (
              <Icon size={18} strokeWidth={1.5} className="shrink-0 text-zinc-600" />
            )}
          </div>
          <input
            ref={inputRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => e.key === "Enter" && handleRename()}
            className="w-full bg-transparent text-base leading-tight font-semibold text-inherit text-zinc-900 outline-none"
          />
        </div>
      ) : (
        <Link href={href} className="flex h-full flex-1 items-center gap-2 overflow-hidden opacity-100 outline-none">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center opacity-100">
            {typeof Icon === "string" ? (
              <span className="text-lg leading-none font-semibold opacity-100">{Icon}</span>
            ) : (
              <Icon size={18} strokeWidth={1.5} className="shrink-0 text-zinc-600" />
            )}
          </div>
          <span
            className={`duration-slow text-base leading-tight font-semibold whitespace-nowrap transition-colors transition-opacity duration-300 ease-linear group-hover:text-zinc-900 ${
              active ? "text-zinc-900" : "text-zinc-600"
            } ${expanded ? "opacity-100" : "opacity-0"}`}>
            {label}
          </span>
        </Link>
      )}
      {!confirmingDelete && notebook && expanded && (
        <button
          onClick={handleMenu}
          className="duration-slow hidden h-6 w-6 items-center justify-center rounded-xl text-zinc-600 transition-colors ease-linear group-hover:flex hover:bg-zinc-200 hover:text-zinc-900">
          <MoreHorizontal size={14} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}
