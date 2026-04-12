import { Zap, Target, Star, Award, BookOpen, Clock } from "lucide-react";

export const userData = {
  name: "Yash Thorat",
  email: "yash@learnrun.com",
  joinedDate: "2024-01-01",
  avatar: undefined,
};

export const statsData = [
  { label: "Games Played", value: 347 },
  { label: "Current Streak", value: "12d" },
  { label: "Longest Streak", value: "45d" },
  { label: "Total Notebooks", value: 24 },
  { label: "Hours Learned", value: 156 },
  { label: "Average Score", value: "94%" },
];

export interface ActivityDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export function generateMockActivityData(): ActivityDay[] {
  const data: ActivityDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const count = (i * 31) % 20;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (count === 0) level = 0;
    else if (count < 5) level = 1;
    else if (count < 10) level = 2;
    else if (count < 15) level = 3;
    else level = 4;
    data.push({
      date: date.toISOString().split("T")[0],
      count,
      level,
    });
  }
  return data;
}

export const activityData = generateMockActivityData();

export const weeklyData = [
  { week: "Mon", games: 12 },
  { week: "Tue", games: 8 },
  { week: "Wed", games: 15 },
  { week: "Thu", games: 5 },
  { week: "Fri", games: 20 },
  { week: "Sat", games: 18 },
  { week: "Sun", games: 10 },
];

export const progressData = [
  { day: 1, xp: 120 },
  { day: 2, xp: 250 },
  { day: 3, xp: 180 },
  { day: 4, xp: 400 },
  { day: 5, xp: 320 },
  { day: 6, xp: 550 },
  { day: 7, xp: 480 },
  { day: 8, xp: 700 },
  { day: 9, xp: 620 },
  { day: 10, xp: 850 },
  { day: 11, xp: 780 },
  { day: 12, xp: 900 },
  { day: 13, xp: 820 },
  { day: 14, xp: 1100 },
  { day: 15, xp: 1050 },
  { day: 16, xp: 1300 },
  { day: 17, xp: 1200 },
  { day: 18, xp: 1450 },
  { day: 19, xp: 1380 },
  { day: 20, xp: 1600 },
  { day: 21, xp: 1520 },
  { day: 22, xp: 1800 },
  { day: 23, xp: 1720 },
  { day: 24, xp: 1900 },
  { day: 25, xp: 1820 },
  { day: 26, xp: 2100 },
  { day: 27, xp: 2050 },
  { day: 28, xp: 2300 },
  { day: 29, xp: 2200 },
  { day: 30, xp: 2500 },
];

export const recentNotebooks = [
  { id: "1", title: "Quantum Physics", date: new Date().toISOString(), games: 12 },
  { id: "2", title: "Calculus I", date: new Date(Date.now() - 86400000).toISOString(), games: 8 },
  { id: "3", title: "Japanese History", date: new Date(Date.now() - 172800000).toISOString(), games: 15 },
  { id: "4", title: "Intro to French", date: new Date(Date.now() - 432000000).toISOString(), games: 5 },
  { id: "5", title: "Digital Art Theory", date: new Date(Date.now() - 604800000).toISOString(), games: 20 },
  { id: "6", title: "Microbiology", date: new Date(Date.now() - 2592000000).toISOString(), games: 18 },
];

export const badges = [
  { id: "1", label: "Alpha Tester", level: "Elite", icon: "🚀" },
  { id: "2", label: "7 Day Streak", level: "Pro", icon: "🔥" },
  { id: "3", label: "Early Bird", level: "Basic", icon: "🌅" },
  { id: "4", label: "Master Binder", level: "Rare", icon: "📚" },
  { id: "5", label: "Top Scorer", level: "Legendary", icon: "🏆" },
  { id: "6", label: "Deep Learner", level: "Pro", icon: "🧠" },
];
