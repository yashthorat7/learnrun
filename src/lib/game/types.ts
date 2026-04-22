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
export interface CarState {
  x: number;
  z: number;
  angle: number;
  speed: number;
  keys: Record<string, boolean>;
  lastBlockX: number;
  lastBlockZ: number;
  lastHeading: Direction;
  tiltX: number;
  tiltZ: number;
  turnVel: number;
  pitchVel: number;
  rollVel: number;
  wheelRot: number;
  y: number;
  driftVel: number;
  onFootpath: boolean;
  lastOnFootpath: boolean;
  inStation: boolean;
  lastLogicX: number;
  lastLogicZ: number;
  blockingVal: number | null;
  blockingAxis: "x" | "z" | null;
  blockingDir: number | null;
  blockingOrthoMin: number | null;
  blockingOrthoMax: number | null;
  pendingSealVal: number | null;
  pendingSealAxis: "x" | "z" | null;
  pendingSealDir: number | null;
  pendingSealOrthoMin: number | null;
  pendingSealOrthoMax: number | null;
  stuckTime?: number;
}
