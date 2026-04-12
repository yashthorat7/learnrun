import { Notebook, UserProfile } from "./types";

const KEYS = { notebooks: "learnrun_notebooks", user: "learnrun_user" } as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export const store = {
  getNotebooks(): Notebook[] {
    return read<Notebook[]>(KEYS.notebooks, []);
  },

  saveNotebook(nb: Notebook) {
    const all = this.getNotebooks();
    const idx = all.findIndex((n) => n.id === nb.id);
    if (idx >= 0) all[idx] = nb;
    else all.unshift(nb);
    write(KEYS.notebooks, all);
    return all;
  },

  deleteNotebook(id: string) {
    const all = this.getNotebooks().filter((n) => n.id !== id);
    write(KEYS.notebooks, all);
    return all;
  },

  renameNotebook(id: string, title: string) {
    const all = this.getNotebooks();
    const nb = all.find((n) => n.id === id);
    if (nb) nb.title = title;
    write(KEYS.notebooks, all);
    return all;
  },

  getNotebook(id: string): Notebook | undefined {
    return this.getNotebooks().find((n) => n.id === id);
  },

  getUser(): UserProfile {
    return read<UserProfile>(KEYS.user, { name: "", email: "", joinedDate: "", isLoggedIn: false });
  },

  login(name: string, email: string) {
    const user: UserProfile = { name, email, joinedDate: new Date().toISOString(), isLoggedIn: true };
    write(KEYS.user, user);
    return user;
  },

  logout() {
    write(KEYS.user, { name: "", email: "", joinedDate: "", isLoggedIn: false });
  },

  deleteAccount() {
    localStorage.removeItem(KEYS.notebooks);
    localStorage.removeItem(KEYS.user);
  },
};
