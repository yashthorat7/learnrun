"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Notebook, UserProfile } from "./types";
import { supabase } from "@/lib/supabase/client";

interface NotebookCtx {
  notebooks: Notebook[];
  isLoading: boolean;
  save: (nb: Notebook) => Promise<Notebook | undefined>;
  remove: (id: string) => Promise<void>;
  rename: (id: string, title: string) => Promise<void>;
}

interface UserCtx {
  user: UserProfile;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const NotebookContext = createContext<NotebookCtx>({
  notebooks: [],
  isLoading: true,
  save: async () => undefined,
  remove: async () => {},
  rename: async () => {},
});

const UserContext = createContext<UserCtx>({
  user: { name: "", email: "", joinedDate: "", isLoggedIn: false },
  logout: async () => {},
  deleteAccount: async () => {},
});

export const useNotebooks = () => useContext(NotebookContext);
export const useUser = () => useContext(UserContext);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserProfile>({ name: "", email: "", joinedDate: "", isLoggedIn: false });

  const getHeaders = async () => {
    const { data } = await supabase.auth.getSession();
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.session?.access_token}`,
    };
  };

  const fetchUserData = useCallback(async () => {
    setIsLoading(true);
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      setUser({ name: "", email: "", joinedDate: "", isLoggedIn: false });
      setNotebooks([]);
      setIsLoading(false);
      return;
    }

    setUser({
      name: session.user.user_metadata?.full_name || session.user.email || "User",
      email: session.user.email || "",
      avatarUrl: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture,
      joinedDate: session.user.created_at,
      isLoggedIn: true,
    });

    const res = await fetch("/api/notebooks", { headers: await getHeaders() });
    if (res.ok) {
      const nbs = await res.json();
      setNotebooks(nbs);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchUserData();
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      fetchUserData();
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [fetchUserData]);

  const save = useCallback(async (nb: Notebook) => {
    setNotebooks((prev) => {
      if (prev.some((n) => n.id === nb.id)) return prev;
      return [nb, ...prev];
    });
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: await getHeaders(),
      body: JSON.stringify(nb),
    });
    if (res.ok) {
      const saved = await res.json();
      setNotebooks((prev) => prev.map((n) => (n.id === nb.id ? saved : n)));
      return saved;
    }
  }, []);

  const remove = useCallback(async (id: string) => {
    setNotebooks((prev) => prev.filter((n) => n.id !== id));
    await fetch(`/api/notebooks?id=${id}`, {
      method: "DELETE",
      headers: await getHeaders(),
    });
  }, []);

  const rename = useCallback(async (id: string, title: string) => {
    setNotebooks((prev) => prev.map((n) => (n.id === id ? { ...n, title } : n)));

    await fetch("/api/notebooks", {
      method: "PATCH",
      headers: await getHeaders(),
      body: JSON.stringify({ id, title }),
    });
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const deleteAccount = useCallback(async () => {
    await fetch("/api/profile", {
      method: "POST",
      headers: await getHeaders(),
      body: JSON.stringify({ action: "delete_account" }),
    });
    await supabase.auth.signOut();
  }, []);

  return (
    <NotebookContext.Provider value={{ notebooks, isLoading, save, remove, rename }}>
      <UserContext.Provider value={{ user, logout, deleteAccount }}>{children}</UserContext.Provider>
    </NotebookContext.Provider>
  );
}
