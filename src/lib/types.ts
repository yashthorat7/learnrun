import { LucideIcon } from "lucide-react";
export interface Topic {
  title: string;
  subtopics: string[];
  completed?: string[];
}
export interface Notebook {
  id: string;
  title: string;
  emoji: string;
  isPublic: boolean;
  prompt: string;
  topics: Topic[];
  selectedGame: string;
  createdAt: string;
}
export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  joinedDate: string;
  isLoggedIn: boolean;
}
export interface GameDef {
  icon: LucideIcon;
  label: string;
  description: string;
}
export interface PublicNotebook {
  id: string;
  title: string;
  isPublic: boolean;
  selectedGame: string;
}
