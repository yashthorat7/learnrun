"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, Plus, Compass, User } from "lucide-react";
import { monochromeEmojis } from "@/data/emojis";
import { SidebarItem } from "./item";

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const topNav = [
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: Plus, label: "New Notebook", href: "/" },
  ];

  const notebooksNav = Array.from({ length: 12 }, (_, i) => ({
    icon: monochromeEmojis[i % monochromeEmojis.length],
    label: `Notebook ${i + 1}`,
    href: `/notebooks/${i + 1}`,
  }));

  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`absolute inset-y-3 left-3 z-40 flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 ${
        open ? "w-48" : "w-[60px]"
      }`}>
      <div className="flex flex-col gap-1 p-2">
        <Link href="/" className="group flex h-10 shrink-0 items-center gap-2 rounded-xl px-2 hover:bg-neutral-100">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center">
            <Zap size={18} strokeWidth={1.5} className="shrink-0 text-neutral-900" />
          </div>
          <span
            className={`text-[13px] font-bold whitespace-nowrap text-neutral-900 transition-all group-hover:text-neutral-500 ${
              open ? "opacity-100" : "opacity-0"
            }`}>
            LearnRun
          </span>
        </Link>
        {topNav.map((item) => (
          <SidebarItem
            key={item.label}
            href={item.href}
            icon={item.icon}
            label={item.label}
            show={open}
            active={pathname === item.href}
          />
        ))}
      </div>

      <div className="h-[1px] w-full bg-neutral-200" />

      <nav className="scrollbar-hide flex flex-1 flex-col gap-1 overflow-y-auto p-2">
        {notebooksNav.map((item) => (
          <SidebarItem
            key={item.label}
            href={item.href}
            icon={item.icon}
            label={item.label}
            show={open}
            active={pathname === item.href}
            isNotebook={true}
          />
        ))}
      </nav>

      <div className="h-[1px] w-full bg-neutral-200" />

      <div className="px-2 py-2">
        <Link
          href="/profile"
          className="flex h-12 items-center gap-3 overflow-hidden rounded-xl px-[5px] text-neutral-500 hover:bg-neutral-100">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50">
            <User size={16} strokeWidth={1.5} />
          </div>
          <span
            className={`text-[13px] font-medium whitespace-nowrap transition-opacity ${
              open ? "opacity-100" : "opacity-0"
            }`}>
            Yash Thorat
          </span>
        </Link>
      </div>
    </aside>
  );
}
