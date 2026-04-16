"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Plus, Compass, User } from "lucide-react";
import { useNotebooks, useUser } from "@/providers/store-provider";
import { useAuth } from "@/components/auth/provider";
import { useToast, useContextMenu, SkeletonNavItem } from "@/components/ui";
import { NavItem } from "./nav-item";
export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { notebooks, isLoading, rename, remove } = useNotebooks();
  const { user } = useUser();
  const { openAuth, isLoggedIn } = useAuth();
  const { toast } = useToast();
  const { activeId } = useContextMenu();
  const expanded = open || !!activeId;
  const nav = [
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: Plus, label: "New Notebook", href: "/" },
  ];
  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`absolute inset-y-3 left-3 z-40 flex flex-col rounded-2xl border border-neutral-200 bg-white transition-all duration-200 ${
        expanded ? "w-48" : "w-[60px]"
      }`}>
      <div className="flex flex-col gap-1 p-2">
        <Link
          href="/"
          className="group flex h-10 items-center gap-2 rounded-xl px-2 transition-colors duration-200 hover:bg-neutral-50">
          <img src="/icon.png" alt="LearnRun" className="h-6 w-6 shrink-0 object-cover" />
          <span
            className={`text-[14px] font-bold whitespace-nowrap text-neutral-900 transition-opacity duration-200 ${
              expanded ? "opacity-100" : "opacity-0"
            }`}>
            LearnRun
          </span>
        </Link>
        {nav.map((item) => (
          <NavItem
            key={item.label}
            href={item.href}
            icon={item.icon}
            label={item.label}
            expanded={expanded}
            active={pathname === item.href}
          />
        ))}
      </div>
      <div className="h-px bg-neutral-200" />
      <nav className="hide-scrollbar flex flex-1 flex-col gap-1 overflow-y-auto p-2">
        {isLoading ? (
          <>
            <SkeletonNavItem />
            <SkeletonNavItem />
          </>
        ) : (
          notebooks.slice(0, 20).map((nb) => (
            <NavItem
              key={nb.id}
              href={`/workspace/${nb.id}`}
              icon={nb.emoji}
              label={nb.title}
              expanded={expanded}
              active={pathname === `/workspace/${nb.id}`}
              notebook
              onRename={(title) => {
                rename(nb.id, title);
                toast("Renamed");
              }}
              onDelete={() => {
                remove(nb.id);
                toast("Deleted");
              }}
            />
          ))
        )}
      </nav>
      <div className="h-px bg-neutral-200" />
      <div className="p-2">
        <button
          onClick={() => (isLoggedIn ? router.push("/profile") : openAuth())}
          className="flex h-12 w-full items-center gap-3 rounded-xl px-[5px] text-neutral-500 transition-colors duration-200 hover:bg-neutral-50">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50 grayscale">
            {isLoggedIn && user.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <User size={16} strokeWidth={1.5} />
            )}
          </div>
          <span
            className={`text-[13px] font-medium whitespace-nowrap transition-opacity duration-200 ${expanded ? "opacity-100" : "opacity-0"}`}>
            {isLoggedIn ? "Profile" : "Sign In"}
          </span>
        </button>
      </div>
    </aside>
  );
}
