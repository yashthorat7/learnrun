export type Direction = "w" | "a" | "s" | "d";
export interface RoadData {
  dir: Direction;
  type: "arrow" | "plus" | "star" | "side" | "straight" | "corner" | "t" | "end" | "cross";
  color?: string;
  label?: string;
  span?: number;
  spanDir?: Direction;
  isBody?: boolean;
  bid?: string;
  roadSides?: Direction[];
}
export type WorldGrid = Record<string, RoadData>;
export interface QuestionData {
  id: string;
  q: string;
  options: {
    left: string;
    forward: string;
    right: string;
  };
  correctTurn: "left" | "forward" | "right";
}
