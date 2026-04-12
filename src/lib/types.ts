import { LucideIcon } from "lucide-react";

export interface Topic {
  title: string;
  subtopics: string[];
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

export interface Badge {
  id: string;
  label: string;
  level: string;
  icon: string;
}

export interface GameDefinition {
  icon: LucideIcon;
  label: string;
  description: string;
}

export interface ActivityDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface StatItem {
  label: string;
  value: string | number;
}
