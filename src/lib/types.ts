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
export interface Badge {
  id: string;
  label: string;
  level: string;
  icon: string;
}
export interface GameDef {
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
export interface UserStats {
  email: string;
  name: string;
  games_played: number;
  current_streak: number;
  longest_streak: number;
  hours_learned: number;
  average_score: number;
}
export interface UserActivity {
  user_email: string;
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}
export interface UserProgress {
  user_email: string;
  day: number;
  xp: number;
}
export interface ProfileData {
  stats: UserStats | null;
  activity: UserActivity[];
  progress: UserProgress[];
}
export interface PublicNotebook {
  id: string;
  title: string;
  isPublic: boolean;
  selectedGame: string;
}
