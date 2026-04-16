"use client";
import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react";
import { Notebook, UserProfile } from "@/lib/types";
import { supabase } from "@/lib/supabase/client";
interface NotebookCtx {
  notebooks: Notebook[];
  isLoading: boolean;
  save: (nb: Notebook) => Promise<Notebook | undefined>;
  remove: (id: string) => Promise<void>;
  rename: (id: string, title: string) => Promise<void>;
  updateNotebook: (id: string, updates: Partial<Notebook>) => Promise<void>;
}
interface UserCtx {
  user: UserProfile;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}
const defaultUser: UserProfile = { name: "", email: "", joinedDate: "", isLoggedIn: false };
const NbCtx = createContext<NotebookCtx>({
  notebooks: [],
  isLoading: true,
  save: async () => undefined,
  remove: async () => {},
  rename: async () => {},
  updateNotebook: async () => {},
});
const UsrCtx = createContext<UserCtx>({
  user: defaultUser,
  logout: async () => {},
  deleteAccount: async () => {},
});
export const useNotebooks = () => useContext(NbCtx);
export const useUser = () => useContext(UsrCtx);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const headers = async () => {
    const { data } = await supabase.auth.getSession();
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.session?.access_token || ""}`,
    };
  };
  const loadedRef = useRef(false);
  const load = useCallback(async () => {
    if (!loadedRef.current) setIsLoading(true);
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      setUser(defaultUser);
      setNotebooks([]);
      setIsLoading(false);
      loadedRef.current = true;
      return;
    }
    const meta = session.user.user_metadata;
    setUser({
      name: meta?.full_name || session.user.email || "User",
      email: session.user.email || "",
      avatarUrl: meta?.avatar_url || meta?.picture,
      joinedDate: session.user.created_at,
      isLoggedIn: true,
    });
    const res = await fetch("/api/notebooks", { headers: await headers() });
    if (res.ok) setNotebooks(await res.json());
    setIsLoading(false);
    loadedRef.current = true;
  }, []);
  useEffect(() => {
    load();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        loadedRef.current = false;
      }
      load();
    });
    return () => data.subscription.unsubscribe();
  }, [load]);
  const save = useCallback(async (nb: Notebook) => {
    setNotebooks((prev) => (prev.some((n) => n.id === nb.id) ? prev : [nb, ...prev]));
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: await headers(),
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
    await fetch(`/api/notebooks?id=${id}`, { method: "DELETE", headers: await headers() });
  }, []);
  const rename = useCallback(async (id: string, title: string) => {
    setNotebooks((prev) => prev.map((n) => (n.id === id ? { ...n, title } : n)));
    await fetch("/api/notebooks", {
      method: "PATCH",
      headers: await headers(),
      body: JSON.stringify({ id, title }),
    });
  }, []);
  const updateNotebook = useCallback(async (id: string, updates: Partial<Notebook>) => {
    setNotebooks((prev) => prev.map((n) => (n.id === id ? { ...n, ...updates } : n)));
    await fetch("/api/notebooks", {
      method: "PATCH",
      headers: await headers(),
      body: JSON.stringify({ id, ...updates }),
    });
  }, []);
  const logout = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);
  const deleteAccount = useCallback(async () => {
    await fetch("/api/profile", {
      method: "POST",
      headers: await headers(),
      body: JSON.stringify({ action: "delete_account" }),
    });
    await supabase.auth.signOut();
  }, []);
  return (
    <NbCtx.Provider value={{ notebooks, isLoading, save, remove, rename, updateNotebook }}>
      <UsrCtx.Provider value={{ user, logout, deleteAccount }}>{children}</UsrCtx.Provider>
    </NbCtx.Provider>
  );
}
