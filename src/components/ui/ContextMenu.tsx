"use client";
import { useState, useCallback, ReactNode, createContext, useContext } from "react";
import { createPortal } from "react-dom";
import { animations } from "@/lib/utils/animations";
import { LucideIcon } from "lucide-react";
interface MenuItem {
  label: string;
  onClick: () => void;
  danger?: boolean;
  icon?: LucideIcon | string;
}
interface MenuState {
  id: string | null;
  x: number;
  y: number;
  items: MenuItem[];
}
interface CtxMenuCtx {
  open: (id: string, x: number, y: number, items: MenuItem[]) => void;
  close: () => void;
  activeId: string | null;
}
const Ctx = createContext<CtxMenuCtx>({ open: () => {}, close: () => {}, activeId: null });
export const useContextMenu = () => useContext(Ctx);
export function ContextMenuProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<MenuState>({ id: null, x: 0, y: 0, items: [] });
  const open = useCallback((id: string, x: number, y: number, items: MenuItem[]) => {
    setMenu({ id, x, y, items });
  }, []);
  const close = useCallback(() => {
    setMenu({ id: null, x: 0, y: 0, items: [] });
  }, []);
  return (
    <Ctx.Provider value={{ open, close, activeId: menu.id }}>
      {children}
      {menu.id &&
        typeof window !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100]" onClick={close}>
            <div
              style={{
                left: Math.max(0, menu.x - 112),
                top: menu.y < window.innerHeight / 2 ? menu.y : menu.y - (menu.items.length * 36 + 8),
              }}
              onClick={(e) => e.stopPropagation()}
              className={`${animations.zoomIn} fixed z-[101] flex w-48 flex-col gap-1 rounded-xl border border-zinc-300 bg-white p-1 shadow-none backdrop-blur-none`}>
              {menu.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.onClick();
                      close();
                    }}
                    className={`duration-slow flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-base leading-tight font-semibold transition-colors ease-linear ${
                      item.danger ? "text-red-500 hover:bg-red-50" : "text-zinc-900 hover:bg-zinc-100"
                    }`}>
                    {Icon && (
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center opacity-100">
                        {typeof Icon === "string" ? (
                          <span className="text-sm leading-none opacity-100">{Icon}</span>
                        ) : (
                          <Icon size={14} strokeWidth={1.5} className="shrink-0 text-inherit" />
                        )}
                      </div>
                    )}
                    <span className="flex-1">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </Ctx.Provider>
  );
}
