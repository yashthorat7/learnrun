"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { store } from "./store";
import { Notebook, UserProfile } from "./types";

interface NotebookCtx {
  notebooks: Notebook[];
  save: (nb: Notebook) => void;
  remove: (id: string) => void;
  rename: (id: string, title: string) => void;
}

interface UserCtx {
  user: UserProfile;
  login: (name: string, email: string) => void;
  logout: () => void;
  deleteAccount: () => void;
}

const NotebookContext = createContext<NotebookCtx>({
  notebooks: [],
  save: () => {},
  remove: () => {},
  rename: () => {},
});

const UserContext = createContext<UserCtx>({
  user: { name: "", email: "", joinedDate: "", isLoggedIn: false },
  login: () => {},
  logout: () => {},
  deleteAccount: () => {},
});

export const useNotebooks = () => useContext(NotebookContext);
export const useUser = () => useContext(UserContext);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [user, setUser] = useState<UserProfile>({ name: "", email: "", joinedDate: "", isLoggedIn: false });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNotebooks(store.getNotebooks());
    setUser(store.getUser());
  }, []);

  const save = useCallback((nb: Notebook) => setNotebooks(store.saveNotebook(nb)), []);
  const remove = useCallback((id: string) => setNotebooks(store.deleteNotebook(id)), []);
  const rename = useCallback((id: string, title: string) => setNotebooks(store.renameNotebook(id, title)), []);

  const login = useCallback((name: string, email: string) => setUser(store.login(name, email)), []);
  const logout = useCallback(() => {
    store.logout();
    setUser(store.getUser());
  }, []);
  const deleteAccount = useCallback(() => {
    store.deleteAccount();
    setUser({ name: "", email: "", joinedDate: "", isLoggedIn: false });
  }, []);

  return (
    <NotebookContext.Provider value={{ notebooks, save, remove, rename }}>
      <UserContext.Provider value={{ user, login, logout, deleteAccount }}>{children}</UserContext.Provider>
    </NotebookContext.Provider>
  );
}
