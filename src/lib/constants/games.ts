import { Car, Sword, Puzzle, Ghost, Brain, Trophy, Mountain } from "lucide-react";
import { GameDef } from "@/lib/types";
export const GAMES: GameDef[] = [
  { icon: Car, label: "Racing", description: "High-speed racing through circuits." },
  { icon: Sword, label: "Adventure", description: "Journey through ancient ruins." },
  { icon: Puzzle, label: "Puzzle", description: "Complex logic and spatial puzzles." },
  { icon: Ghost, label: "Arcade", description: "Retro action with high-score chasing." },
  { icon: Brain, label: "Strategy", description: "Tactical turn-based combat." },
  { icon: Trophy, label: "Sports", description: "Athletic disciplines and ranks." },
  { icon: Mountain, label: "Exploration", description: "Vast open world discovery." },
];
