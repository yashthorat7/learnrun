"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Plus, BookOpen, Compass, Award, User, Settings, Sparkles, LucideIcon } from "lucide-react";

const nav = [
  { icon: Plus, label: "New Notebook", href: "/workspace" },
  { icon: BookOpen, label: "Notebooks", href: "/notebooks" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Award, label: "Badges", href: "/badges" },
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
    className={`group flex h-10 items-center gap-3 rounded-xl px-[13px] hover:bg-neutral-100 ${active ? "text-neutral-900" : "text-neutral-400 hover:text-neutral-900"}`}>
    <Icon size={18} strokeWidth={1.5} className="shrink-0" />
    <span
      className={`text-[13px] font-medium whitespace-nowrap transition-opacity ${show ? "opacity-100" : "opacity-0"}`}>
      {label}
    </span>
  </Link>
);

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`absolute inset-y-3 left-3 z-40 flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 ${open ? "w-48" : "w-[60px]"}`}>
      <div className="flex h-12 shrink-0 items-center gap-3 px-[21px]">
        <Zap size={18} strokeWidth={1.5} className="shrink-0" />
        <span className={`text-sm font-bold transition-opacity ${open ? "opacity-100" : "opacity-0"}`}>LearnRun</span>
      </div>

      <div className="px-2">
        <Item href="/premium" icon={Sparkles} label="Premium" show={open} />
      </div>

      <nav className="flex flex-1 flex-col justify-center gap-1 px-2">
        {nav.map((item) => (
          <Item key={item.label} href={item.href} icon={item.icon} label={item.label} show={open} />
        ))}
      </nav>

      <div className="mb-2 flex flex-col gap-1 px-2">
        <Item href="/settings" icon={Settings} label="Settings" show={open} />
        <Item href="/profile" icon={User} label="Yash Thorat" show={open} active />
      </div>
    </aside>
  );
}
