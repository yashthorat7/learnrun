import { Notebook, Topic, PublicNotebook } from "@/lib/types";

export interface NotebookRow {
  id: string;
  user_email: string;
  title: string;
  emoji: string;
  is_public: boolean;
  prompt: string;
  topics: Topic[];
  selected_game: string;
  created_at: string;
}

export function toNotebookPublic(row: Partial<NotebookRow>): PublicNotebook {
  return {
    id: row.id || "",
    title: row.title || "",
    isPublic: !!row.is_public,
    selectedGame: row.selected_game || "Racing",
  };
}

export function stripProgress(topics: Topic[]): Topic[] {
  return topics.map((t) => ({ ...t, completed: [] }));
}

export function toNotebookFull(row: NotebookRow, viewerEmail?: string): Notebook {
  const isOwner = !viewerEmail || row.user_email === viewerEmail;
  return {
    id: row.id,
    title: row.title,
    emoji: row.emoji,
    isPublic: row.is_public,
    prompt: row.prompt,
    topics: isOwner ? row.topics : stripProgress(row.topics),
    selectedGame: row.selected_game,
    createdAt: row.created_at,
  };
}

export function toNotebookRow(notebook: Partial<Notebook>) {
  return {
    title: notebook.title,
    emoji: notebook.emoji,
    is_public: notebook.isPublic,
    prompt: notebook.prompt,
    topics: notebook.topics,
    selected_game: notebook.selectedGame,
  };
}
