import { Direction } from "@/lib/game/types";
import { BUILDING_COLORS, ALPHABET } from "@/lib/game/constants";

export const randomColor = (avoid?: string): string => {
  let c: string;
  do {
    c = BUILDING_COLORS[Math.floor(Math.random() * BUILDING_COLORS.length)];
  } while (c === avoid);
  return c;
};

export const randomLetter = () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)];

export const perpendicularDirs = (dir: Direction): Direction[] =>
  dir === "w" || dir === "s" ? ["a", "d"] : ["w", "s"];

export const oppositeDir = (dir: Direction): Direction => {
  if (dir === "w") return "s";
  if (dir === "s") return "w";
  if (dir === "a") return "d";
  return "a";
};

export const uid = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
