import { ActivityDay, Badge, StatItem } from "@/lib/types";

export const statsData: StatItem[] = [
  { label: "Games Played", value: 0 },
  { label: "Current Streak", value: "0d" },
  { label: "Longest Streak", value: "0d" },
  { label: "Total Notebooks", value: 0 },
  { label: "Hours Learned", value: 0 },
  { label: "Average Score", value: "0%" },
];

function generateMockActivityData(): ActivityDay[] {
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
    data.push({ date: date.toISOString().split("T")[0], count, level });
  }
  return data;
}

export const activityData = generateMockActivityData();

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

export const badges: Badge[] = [
  { id: "1", label: "Alpha Tester", level: "Elite", icon: "🚀" },
  { id: "2", label: "7 Day Streak", level: "Pro", icon: "🔥" },
  { id: "3", label: "Early Bird", level: "Basic", icon: "🌅" },
  { id: "4", label: "Master Binder", level: "Rare", icon: "📚" },
  { id: "5", label: "Top Scorer", level: "Legendary", icon: "🏆" },
  { id: "6", label: "Deep Learner", level: "Pro", icon: "🧠" },
];
