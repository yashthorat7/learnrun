import { Car, Sword, Puzzle, Ghost, Brain, Trophy, Mountain, LucideIcon } from "lucide-react";

export const rings = [0, 1, 2];

export const topics = [
  "Introduction to the Concept",
  "Fundamental Principles",
  "Advanced Implementation",
  "Real-world Case Studies",
  "Practical Exercise",
  "Final Assessment Review",
];

export interface GameDefinition {
  icon: LucideIcon;
  label: string;
  description: string;
}

export const games: GameDefinition[] = [
  {
    icon: Car,
    label: "Racing",
    description: "High-speed competitive racing through urban streets and challenging professional circuits.",
  },
  {
    icon: Sword,
    label: "Adventure",
    description: "Embark on an epic journey through ancient ruins and mystical lands filled with secrets.",
  },
  {
    icon: Puzzle,
    label: "Puzzle",
    description: "Challenge your mind with complex logic puzzles and gratifying spatial arrangement tasks.",
  },
  {
    icon: Ghost,
    label: "Arcade",
    description: "Classic retro-style action with fast-paced gameplay and high-score chasing mechanics.",
  },
  {
    icon: Brain,
    label: "Strategy",
    description: "Plan your moves carefully to outsmart opponents in deep tactical turn-based combat.",
  },
  {
    icon: Trophy,
    label: "Sports",
    description: "Compete in various athletic disciplines and climb the ranks to become a world champion.",
  },
  {
    icon: Mountain,
    label: "Exploration",
    description: "Discover breathtaking landscapes and hidden wonders in a vast, open world environment.",
  },
];
