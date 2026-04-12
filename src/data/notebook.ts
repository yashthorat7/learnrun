import { Car, Sword, Puzzle, Ghost, Brain, Trophy, Mountain } from "lucide-react";
import { GameDefinition, Topic } from "@/lib/types";

export const BINDER_RINGS = [0, 1, 2];

export const DEFAULT_TOPICS: Topic[] = [
  { title: "Introduction to the Concept", subtopics: ["What it is", "Why it matters", "Historical context"] },
  { title: "Fundamental Principles", subtopics: ["Core theory", "Key terminology", "Basic frameworks"] },
  { title: "Advanced Implementation", subtopics: ["Best practices", "Common patterns", "Edge cases"] },
  { title: "Real-world Case Studies", subtopics: ["Industry examples", "Success stories", "Lessons learned"] },
  { title: "Practical Exercise", subtopics: ["Hands-on tasks", "Problem solving", "Self assessment"] },
  { title: "Final Assessment Review", subtopics: ["Key takeaways", "Review questions", "Next steps"] },
];

export const GAMES: GameDefinition[] = [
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
