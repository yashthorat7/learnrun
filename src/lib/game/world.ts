import { Direction, RoadData, WorldGrid } from "@/lib/game/types";
import { GRID_SIZE, DIR_MAP, BUILDING_COLORS, ALPHABET, LANDMARK_COLOR } from "@/lib/game/constants";
const randomColor = (avoid?: string): string => {
  let c: string;
  do {
    c = BUILDING_COLORS[Math.floor(Math.random() * BUILDING_COLORS.length)];
  } while (c === avoid);
  return c;
};
const randomLetter = () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
const perpendicularDirs = (dir: Direction): Direction[] => (dir === "w" || dir === "s" ? ["a", "d"] : ["w", "s"]);
const oppositeDir = (dir: Direction): Direction => {
  if (dir === "w") return "s";
  if (dir === "s") return "w";
  if (dir === "a") return "d";
  return "a";
};
const uid = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
function placeBuildingLine(
  grid: WorldGrid,
  sx: number,
  sy: number,
  length: number,
  lineDir: Direction,
  perpDir: Direction,
) {
  const { dx: lDx, dy: lDy } = DIR_MAP[lineDir];
  const { dx: pDx, dy: pDy } = DIR_MAP[perpDir];
  let i = 1;
  let prevColor = "";
  while (i <= length) {
    const checkKey = `${sx + lDx * i + pDx},${sy + lDy * i + pDy}`;
    if (grid[checkKey]) {
      i++;
      continue;
    }
    let bLen = 0;
    const maxAttempt = Math.random() > 0.6 ? 3 : Math.random() > 0.4 ? 2 : 1;
    for (let b = 0; b < maxAttempt; b++) {
      const tx = sx + lDx * (i + b) + pDx;
      const ty = sy + lDy * (i + b) + pDy;
      if (i + b > length || grid[`${tx},${ty}`]) break;
      bLen++;
    }
    if (bLen === 0) {
      i++;
      continue;
    }
    const bid = uid("b");
    const label = randomLetter();
    const color = randomColor(prevColor);
    prevColor = color;
    for (let b = 0; b < bLen; b++) {
      const tx = sx + lDx * (i + b) + pDx;
      const ty = sy + lDy * (i + b) + pDy;
      grid[`${tx},${ty}`] = {
        dir: lineDir,
        type: "side",
        color,
        label,
        bid,
        span: b === 0 ? bLen : undefined,
        spanDir: b === 0 ? lineDir : undefined,
        isBody: b > 0,
        roadSides: [oppositeDir(perpDir)],
      };
    }
    i += bLen;
  }
}
function placeJunctionLandmarks(grid: WorldGrid, jx: number, jy: number, dir: Direction) {
  const diagonals = [
    { ox: 1, oy: 1 },
    { ox: -1, oy: 1 },
    { ox: 1, oy: -1 },
    { ox: -1, oy: -1 },
  ];
  for (const { ox, oy } of diagonals) {
    const variant = Math.floor(Math.random() * 3);
    const cells = [{ dx: ox, dy: oy }];
    if (variant === 1) cells.push({ dx: ox * 2, dy: oy });
    if (variant === 2) cells.push({ dx: ox, dy: oy * 2 });
    const bid = `h_${jx}_${jy}_${ox}_${oy}`;
    const color = randomColor();
    const label = randomLetter();
    let isSpaceEmpty = true;
    for (const c of cells) {
      if (grid[`${jx + c.dx * GRID_SIZE},${jy + c.dy * GRID_SIZE}`]) {
        isSpaceEmpty = false;
        break;
      }
    }
    if (isSpaceEmpty) {
      cells.forEach((c, b) => {
        const key = `${jx + c.dx * GRID_SIZE},${jy + c.dy * GRID_SIZE}`;
        grid[key] = {
          dir,
          type: "side",
          color,
          label,
          bid,
          span: b === 0 ? cells.length : undefined,
          spanDir: b === 0 ? (variant === 1 ? (ox > 0 ? "d" : "a") : oy > 0 ? "s" : "w") : undefined,
          isBody: b > 0,
          roadSides: [c.dx > 0 ? "a" : "d", c.dy > 0 ? "w" : "s"],
        };
      });
    } else {
      const immediateKey = `${jx + ox * GRID_SIZE},${jy + oy * GRID_SIZE}`;
      if (!grid[immediateKey]) {
        grid[immediateKey] = {
          dir,
          type: "side",
          color,
          label,
          bid,
          span: 1,
          roadSides: [ox > 0 ? "a" : "d", oy > 0 ? "w" : "s"],
        };
      }
    }
  }
}
function placeJunctionArms(grid: WorldGrid, jx: number, jy: number, dir: Direction) {
  const JUNCTION_ARM_LENGTH = 5;
  const allDirs = [dir, ...perpendicularDirs(dir)];
  for (const bDir of allDirs) {
    for (let i = 1; i <= JUNCTION_ARM_LENGTH; i++) {
      const tx = jx + DIR_MAP[bDir].dx * i;
      const ty = jy + DIR_MAP[bDir].dy * i;
      const key = `${tx},${ty}`;
      if (!grid[key] || grid[key].type === "side") {
        grid[key] = { dir: bDir, type: "arrow" };
        for (const pDir of perpendicularDirs(bDir)) {
          const sKey = `${tx + DIR_MAP[pDir].dx},${ty + DIR_MAP[pDir].dy}`;
          const existing = grid[sKey];
          if (!existing) {
            const bid = `s_${tx}_${ty}_${pDir}`;
            const sides = i === 1 ? [oppositeDir(pDir), oppositeDir(bDir)] : [oppositeDir(pDir)];
            grid[sKey] = {
              dir: bDir,
              type: "side",
              color: randomColor(),
              label: randomLetter(),
              span: 1,
              bid,
              roadSides: sides,
            };
          }
        }
      }
    }
  }
}
function forcePlaceStationBlock(grid: WorldGrid, x: number, y: number, dir: Direction) {
  const key = `${x},${y}`;
  const existing = grid[key];
  if (existing && existing.bid) {
    const targetBID = existing.bid;
    for (const k in grid) {
      if (grid[k].bid === targetBID) {
        delete grid[k];
      }
    }
  }
  grid[key] = {
    dir,
    type: "side",
    color: "#050505",
    label: "⛽",
    span: 1,
    bid: uid("station"),
    roadSides: [oppositeDir(dir)],
  };
}
function placeCheckpointArm(grid: WorldGrid, jx: number, jy: number, dir: Direction) {
  const CHECKPOINT_ARM_LENGTH = 5;
  for (let i = 1; i <= CHECKPOINT_ARM_LENGTH; i++) {
    const tx = jx + DIR_MAP[dir].dx * i;
    const ty = jy + DIR_MAP[dir].dy * i;
    const key = `${tx},${ty}`;
    if (!grid[key] || grid[key].type === "side") {
      grid[key] = { dir, type: "arrow" };
      for (const pDir of perpendicularDirs(dir)) {
        const sx = tx + DIR_MAP[pDir].dx;
        const sy = ty + DIR_MAP[pDir].dy;
        forcePlaceStationBlock(grid, sx, sy, dir);
      }
    }
  }
}
export function spawnRoadSegment(
  prev: WorldGrid,
  startX: number,
  startY: number,
  dir: Direction,
  isCheckpoint = false,
): WorldGrid {
  const grid = { ...prev };
  const { dx, dy } = DIR_MAP[dir];
  const arrowCount = Math.floor(Math.random() * 7) + 6;
  for (let i = 1; i <= arrowCount; i++) {
    const key = `${startX + dx * i},${startY + dy * i}`;
    if (!grid[key] || grid[key].type === "side") {
      grid[key] = { dir, type: "arrow" };
    }
  }
  const jx = startX + dx * (arrowCount + 1);
  const jy = startY + dy * (arrowCount + 1);
  const jKey = `${jx},${jy}`;
  if (!grid[jKey] || grid[jKey].type === "side") {
    grid[jKey] = { dir, type: isCheckpoint ? "star" : "plus" };
    placeJunctionLandmarks(grid, jx, jy, dir);
    if (isCheckpoint) {
      for (const pDir of perpendicularDirs(dir)) {
        const sxSt = jx + DIR_MAP[pDir].dx;
        const sySt = jy + DIR_MAP[pDir].dy;
        forcePlaceStationBlock(grid, sxSt, sySt, dir);
      }
    }
  }
  if (isCheckpoint) {
    placeCheckpointArm(grid, jx, jy, dir);
  } else {
    placeJunctionArms(grid, jx, jy, dir);
  }
  for (const pDir of perpendicularDirs(dir)) {
    placeBuildingLine(grid, startX, startY, arrowCount, dir, pDir);
  }
  return grid;
}
export function cullDistantBlocks(grid: WorldGrid, playerX: number, playerY: number, heading: Direction): WorldGrid {
  const visibleBIDs = new Set<string>();
  const entries: Array<[string, boolean]> = [];
  for (const [key, val] of Object.entries(grid)) {
    const [bx, by] = key.split(",").map(Number);
    const relX = (bx - playerX) / GRID_SIZE;
    const relY = (by - playerY) / GRID_SIZE;
    let fwd = 0,
      lateral = 0;
    if (heading === "w") {
      fwd = -relY;
      lateral = Math.abs(relX);
    } else if (heading === "s") {
      fwd = relY;
      lateral = Math.abs(relX);
    } else if (heading === "a") {
      fwd = -relX;
      lateral = Math.abs(relY);
    } else {
      fwd = relX;
      lateral = Math.abs(relY);
    }
    const visible = fwd <= 35 && fwd >= -3.5 && lateral <= 25;
    if (visible && val.bid) visibleBIDs.add(val.bid);
    entries.push([key, visible]);
  }
  const cleaned: WorldGrid = {};
  for (const [key, vis] of entries) {
    const val = grid[key];
    if (vis || (val.bid && visibleBIDs.has(val.bid))) {
      cleaned[key] = val;
    }
  }
  return cleaned;
}
