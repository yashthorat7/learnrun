"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Plus, Compass, User, MoreHorizontal, Share2, LogOut, Trash2 } from "lucide-react";
import { useNotebooks, useUser } from "@/providers/store-provider";
import { useAuth } from "@/components/auth/Provider";
import { useToast, useContextMenu, SkeletonNavItem } from "@/components/ui";
import { NavItem } from "./NavItem";
import { useEffect } from "react";
export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { notebooks, isLoading, rename, remove } = useNotebooks();
  const { user, logout, deleteAccount } = useUser();
  const { openAuth, isLoggedIn } = useAuth();
  const { toast } = useToast();
  const { activeId, open: openContextMenu, close: closeContextMenu } = useContextMenu();
  const expanded = open || !!activeId;
  useEffect(() => {
    if (!expanded) {
      closeContextMenu();
    }
  }, [expanded, closeContextMenu]);
  const nav = [
    { icon: Compass, label: "Explore", href: "/explore" },
    { icon: Plus, label: "New Notebook", href: "/" },
  ];
  return (
    <aside
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`absolute inset-y-2 left-2 z-40 flex flex-col rounded-xl border border-zinc-300 bg-white transition-[width] duration-300 ease-linear ${
        expanded ? "w-64" : "w-[60px]"
      }`}>
      <div className="flex flex-col gap-1 p-2">
        <Link
          href="/"
          className="group duration-slow active:duration-fast flex h-10 items-center gap-2 rounded-xl px-2 transition-[background-color,transform] ease-linear hover:bg-zinc-100 active:scale-98">
          <img src="/icon.png" alt="LearnRun" className="h-6 w-6 shrink-0 object-cover" />
          <span
            className={`text-base leading-tight font-semibold whitespace-nowrap text-zinc-900 transition-opacity duration-300 ease-linear ${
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
      <div className="h-px bg-zinc-300" />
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
      <div className="h-px bg-zinc-300" />
      <div className="p-2">
        <div className="group duration-slow active:duration-fast relative flex h-10 items-center justify-between rounded-xl px-2 text-zinc-900 transition-[background-color,transform] ease-linear hover:bg-zinc-100 active:scale-98">
          <button
            onClick={() => (isLoggedIn ? undefined : openAuth())}
            className="flex h-full flex-1 items-center gap-2 text-left outline-none">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-300 bg-zinc-100">
              {isLoggedIn && user.avatarUrl ? (
                <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <User size={14} strokeWidth={1.5} className="text-zinc-600" />
              )}
            </div>
            <span
              className={`duration-slow text-base leading-tight font-semibold whitespace-nowrap text-zinc-600 transition-colors transition-opacity duration-300 ease-linear group-hover:text-zinc-900 ${expanded ? "opacity-100" : "opacity-0"}`}>
              {isLoggedIn ? (user.email ? user.email.split("@")[0].split(/[._-]/)[0] : "user") : "sign in"}
            </span>
          </button>

          {isLoggedIn && expanded && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openContextMenu("profile", e.clientX, e.clientY, [
                  {
                    label: "share profile",
                    onClick: () => {
                      const username = user.email ? user.email.split("@")[0] : "";
                      navigator.clipboard.writeText(`${window.location.origin}/${username}`);
                      toast("Link copied");
                    },
                    icon: Share2,
                  },
                  {
                    label: "sign out",
                    onClick: async () => {
                      await logout();
                      toast("Signed out");
                    },
                    icon: LogOut,
                  },
                  {
                    label: "delete account",
                    onClick: async () => {
                      if (confirm("Are you sure you want to delete your account?")) {
                        await deleteAccount();
                        toast("Account deleted");
                      }
                    },
                    danger: true,
                    icon: Trash2,
                  },
                ]);
              }}
              className="duration-slow hidden h-6 w-6 shrink-0 items-center justify-center rounded-xl text-zinc-600 transition-colors ease-linear group-hover:flex hover:bg-zinc-200 hover:text-zinc-900">
              <MoreHorizontal size={14} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
