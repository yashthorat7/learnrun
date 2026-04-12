"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Zap, Plus, Compass, User } from "lucide-react";
import { useNotebooks } from "@/lib/use-store";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/lib/toast";
import { SidebarItem } from "./item";

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { notebooks, rename, remove } = useNotebooks();
  const { openAuth, isLoggedIn } = useAuth();
  const { toast } = useToast();

  const topNav = [
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: Plus, label: "New Notebook", href: "/" },
  ];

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
        {notebooks.slice(0, 20).map((nb) => (
          <SidebarItem
            key={nb.id}
            href={`/workspace/${nb.id}`}
            icon={nb.emoji}
            label={nb.title}
            show={open}
            active={pathname === `/workspace/${nb.id}`}
            isNotebook
            onRename={(title) => {
              rename(nb.id, title);
              toast("Notebook renamed");
            }}
            onDelete={() => {
              remove(nb.id);
              toast("Notebook deleted");
            }}
          />
        ))}
      </nav>

      <div className="h-[1px] w-full bg-neutral-200" />

      <div className="px-2 py-2">
        <button
          onClick={() => (isLoggedIn ? router.push("/profile") : openAuth())}
          className="flex h-12 w-full items-center gap-3 overflow-hidden rounded-xl px-[5px] text-neutral-500 hover:bg-neutral-100">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50">
            <User size={16} strokeWidth={1.5} />
          </div>
          <span
            className={`text-[13px] font-medium whitespace-nowrap transition-opacity ${open ? "opacity-100" : "opacity-0"}`}>
            {isLoggedIn ? "Profile" : "Sign In"}
          </span>
        </button>
      </div>
    </aside>
  );
}
