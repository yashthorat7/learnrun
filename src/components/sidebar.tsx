"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, Plus, BookOpen, Compass, User, LucideIcon } from "lucide-react";

const nav = [
  { icon: Plus, label: "New Notebook", href: "/workspace" },
  { icon: BookOpen, label: "Notebooks", href: "/notebooks" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: User, label: "Profile", href: "/profile" },
];

const Item = ({
  href,
  icon: Icon,
  label,
  show,
  active,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  show: boolean;
  active?: boolean;
}) => (
  <Link
    href={href}
    className={`group flex h-10 items-center gap-3 rounded-xl px-[13px] hover:bg-neutral-100 ${active ? "border border-neutral-200 bg-neutral-50 text-neutral-900" : "text-neutral-500"}`}>
    <Icon size={18} strokeWidth={1.5} className="shrink-0" />
    <span
      className={`text-[13px] font-medium whitespace-nowrap transition-opacity ${show ? "opacity-100" : "opacity-0"}`}>
      {label}
    </span>
  </Link>
);

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`absolute inset-y-3 left-3 z-40 flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 ${open ? "w-48" : "w-[60px]"}`}>
      <Link href="/" className="group flex h-14 shrink-0 items-center gap-3 px-[21px]">
        <Zap size={18} strokeWidth={1.5} className="shrink-0 text-neutral-900" />
        <span
          className={`text-sm font-bold whitespace-nowrap text-neutral-500 transition-all group-hover:text-neutral-900 ${open ? "opacity-100" : "opacity-0"}`}>
          LearnRun
        </span>
      </Link>

      <nav className="flex flex-1 flex-col justify-center gap-1 px-2">
        {nav.map((item) => (
          <Item
            key={item.label}
            href={item.label === "New Notebook" ? "/" : item.href}
            icon={item.icon}
            label={item.label}
            show={open}
            active={(item.label === "New Notebook" && pathname === "/") || pathname === item.href}
          />
        ))}
      </nav>

      <div className="mb-2 px-2">
        <Link
          href="/profile"
          className="flex h-12 items-center gap-3 overflow-hidden rounded-xl px-[10px] text-neutral-500 hover:bg-neutral-100">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50">
            <User size={16} strokeWidth={1.5} />
          </div>
          <span
            className={`text-[13px] font-medium whitespace-nowrap transition-opacity ${open ? "opacity-100" : "opacity-0"}`}>
            Yash Thorat
          </span>
        </Link>
      </div>
    </aside>
  );
}
