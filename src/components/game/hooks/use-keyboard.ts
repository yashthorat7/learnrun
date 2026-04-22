import { useEffect, useRef } from "react";

export function useKeyboard(isPaused: boolean) {
  const keys = useRef<Record<string, boolean>>({ w: false, a: false, d: false, s: false });

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") keys.current.w = true;
      if (k === "s" || e.key === "ArrowDown") keys.current.s = true;
      if (k === "a" || e.key === "ArrowLeft") keys.current.a = true;
      if (k === "d" || e.key === "ArrowRight") keys.current.d = true;
    };
    const up = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") keys.current.w = false;
      if (k === "s" || e.key === "ArrowDown") keys.current.s = false;
      if (k === "a" || e.key === "ArrowLeft") keys.current.a = false;
      if (k === "d" || e.key === "ArrowRight") keys.current.d = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return keys.current;
}
