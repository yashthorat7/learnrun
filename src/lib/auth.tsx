"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { AuthDialog } from "@/components/auth-dialog";
import { useUser } from "@/lib/use-store";
import { useToast } from "@/lib/toast";

interface AuthCtx {
  openAuth: () => void;
  isLoggedIn: boolean;
}

const Ctx = createContext<AuthCtx>({ openAuth: () => {}, isLoggedIn: false });

export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { user, login } = useUser();
  const { toast } = useToast();

  const handleLogin = useCallback(
    (name: string, email: string) => {
      login(name, email);
      toast("Welcome to LearnRun!");
      setOpen(false);
    },
    [login, toast],
  );

  return (
    <Ctx.Provider value={{ openAuth: () => setOpen(true), isLoggedIn: user.isLoggedIn }}>
      {children}
      <AuthDialog open={open} onClose={() => setOpen(false)} onLogin={handleLogin} />
    </Ctx.Provider>
  );
}
