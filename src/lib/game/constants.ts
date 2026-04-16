import { Direction } from "./types";
export const GRID_SIZE = 60;
export const HALF_GRID = GRID_SIZE / 2;
export const BUILDING_COLORS = ["#ffffff", "#f8f9fa", "#f1f3f5", "#e9ecef", "#dee2e6", "#ced4da", "#adb5bd"];
export const LANDMARK_COLOR = "#212529";
export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const EASE_OUT_EXPO = "cubic-bezier(0.16, 1, 0.3, 1)";
export const DIR_MAP: Record<Direction, { dx: number; dy: number; rotation: number }> = {
  w: { dx: 0, dy: -GRID_SIZE, rotation: 0 },
  s: { dx: 0, dy: GRID_SIZE, rotation: 180 },
  a: { dx: -GRID_SIZE, dy: 0, rotation: -90 },
  d: { dx: GRID_SIZE, dy: 0, rotation: 90 },
};
export const ROAD_Y = 0;
export const FOOTPATH_WIDTH = 18;
export const INTER_BUILDING_GAP = 1.0;
export const BUILDING_GAP = 0;
export const BUILDING_H_MIN = 24;
export const BUILDING_H_MAX = 60;
export const FOOTPATH_H = 0.8;
export const STATION_H = 12;
export const CAR_W = 9;
export const CAR_L = 14;
export const CAR_H = 2.5;
export const CAR_ROOF_W = 7;
export const CAR_ROOF_L = 7;
export const CAR_ROOF_H = 2.8;
export const WHEEL_R = 1.8;
export const WHEEL_W = 1.2;
export const WHEEL_OFFSET_X = 4.2;
export const WHEEL_OFFSET_Z_FRONT = 4.5;
export const WHEEL_OFFSET_Z_REAR = 4.5;
export const CAM_HEIGHT = 18;
export const CAM_BACK = 55;
export const CAM_LERP = 0.05;
const G = GRID_SIZE;
export const MAX_SPEED = G * 1.2;
export const MIN_SPEED = 0;
export const ACCELERATION = G * 3.5;
export const BRAKE_DECEL = G * 4.0;
export const FRICTION = G * 0.15;
export const TURN_SPEED_DEG = 360;
export const NEAR_RADIUS = 4.2;
export const MIN_TURN_ANGLE = 70;
export const SUSP_STIFFNESS = 150;
export const SUSP_DAMPING = 12;
export const FEEDBACK_DURATION_MS = 2000;
