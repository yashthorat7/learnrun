"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { AuthDialog } from "./dialog";
import { useUser } from "@/providers/store-provider";
interface AuthCtx {
  openAuth: () => void;
  isLoggedIn: boolean;
}
const Ctx = createContext<AuthCtx>({ openAuth: () => {}, isLoggedIn: false });
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { user } = useUser();
  return (
    <Ctx.Provider value={{ openAuth: () => setOpen(true), isLoggedIn: user.isLoggedIn }}>
      {children}
      <AuthDialog open={open} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
}
