"use client";
import { useState, useCallback, ReactNode, createContext, useContext } from "react";
import { createPortal } from "react-dom";
import { animations } from "@/lib/utils/animations";
interface MenuItem {
  label: string;
  onClick: () => void;
  danger?: boolean;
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
                top: menu.y < window.innerHeight / 2 ? menu.y : menu.y - (menu.items.length * 28 + 8),
              }}
              onClick={(e) => e.stopPropagation()}
              className={`${animations.zoomIn} fixed z-[101] w-28 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1`}>
              {menu.items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    item.onClick();
                    close();
                  }}
                  className={`flex w-full px-3 py-1.5 text-left text-[12px] font-medium transition-colors duration-200 ${animations.scaleOnClick} ${
                    item.danger ? "text-red-500 hover:bg-red-50" : "text-neutral-600 hover:bg-neutral-50"
                  }`}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </Ctx.Provider>
  );
}
