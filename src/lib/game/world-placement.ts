import { Direction, WorldGrid } from "@/lib/game/types";
import { GRID_SIZE, DIR_MAP } from "@/lib/game/constants";
import { randomColor, randomLetter, oppositeDir, uid, perpendicularDirs } from "./world-utils";

export function placeBuildingLine(
  grid: WorldGrid,
  sx: number,
  sy: number,
  length: number,
  lineDir: Direction,
  perpDir: Direction,
) {
  const { dx: lDx, dy: lDy } = DIR_MAP[lineDir],
    { dx: pDx, dy: pDy } = DIR_MAP[perpDir];
  let i = 1,
    prevColor = "";
  while (i <= length) {
    if (grid[`${sx + lDx * i + pDx},${sy + lDy * i + pDy}`]) {
      i++;
      continue;
    }
    let bLen = 0,
      max = Math.random() > 0.6 ? 3 : Math.random() > 0.4 ? 2 : 1;
    for (let b = 0; b < max; b++) {
      if (i + b > length || grid[`${sx + lDx * (i + b) + pDx},${sy + lDy * (i + b) + pDy}`]) break;
      bLen++;
    }
    if (bLen === 0) {
      i++;
      continue;
    }
    const bid = uid("b"),
      label = randomLetter(),
      color = randomColor(prevColor);
    prevColor = color;
    for (let b = 0; b < bLen; b++) {
      grid[`${sx + lDx * (i + b) + pDx},${sy + lDy * (i + b) + pDy}`] = {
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

export function placeJunctionLandmarks(grid: WorldGrid, jx: number, jy: number, dir: Direction) {
  [
    { ox: 1, oy: 1 },
    { ox: -1, oy: 1 },
    { ox: 1, oy: -1 },
    { ox: -1, oy: -1 },
  ].forEach(({ ox, oy }) => {
    const v = Math.floor(Math.random() * 3),
      cells = [{ dx: ox, dy: oy }];
    if (v === 1) cells.push({ dx: ox * 2, dy: oy });
    if (v === 2) cells.push({ dx: ox, dy: oy * 2 });
    const bid = `h_${jx}_${jy}_${ox}_${oy}`,
      color = randomColor(),
      label = randomLetter();
    if (cells.every((c) => !grid[`${jx + c.dx * GRID_SIZE},${jy + c.dy * GRID_SIZE}`])) {
      cells.forEach((c, b) => {
        grid[`${jx + c.dx * GRID_SIZE},${jy + c.dy * GRID_SIZE}`] = {
          dir,
          type: "side",
          color,
          label,
          bid,
          span: b === 0 ? cells.length : undefined,
          spanDir: b === 0 ? (v === 1 ? (ox > 0 ? "d" : "a") : oy > 0 ? "s" : "w") : undefined,
          isBody: b > 0,
          roadSides: [ox > 0 ? "a" : "d", oy > 0 ? "w" : "s"],
        };
      });
    } else if (!grid[`${jx + ox * GRID_SIZE},${jy + oy * GRID_SIZE}`]) {
      grid[`${jx + ox * GRID_SIZE},${jy + oy * GRID_SIZE}`] = {
        dir,
        type: "side",
        color,
        label,
        bid,
        span: 1,
        roadSides: [ox > 0 ? "a" : "d", oy > 0 ? "w" : "s"],
      };
    }
  });
}

export function forcePlaceStationBlock(grid: WorldGrid, x: number, y: number, dir: Direction) {
  const k = `${x},${y}`,
    e = grid[k];
  if (e?.bid) {
    for (const key in grid) if (grid[key].bid === e.bid) delete grid[key];
  }
  grid[k] = {
    dir,
    type: "side",
    color: "#050505",
    label: "⛽",
    span: 1,
    bid: uid("station"),
    roadSides: [oppositeDir(dir)],
  };
}

export function placeJunctionArms(grid: WorldGrid, jx: number, jy: number, dir: Direction) {
  [dir, ...perpendicularDirs(dir)].forEach((bDir) => {
    for (let i = 1; i <= 5; i++) {
      const tx = jx + DIR_MAP[bDir].dx * i,
        ty = jy + DIR_MAP[bDir].dy * i,
        key = `${tx},${ty}`;
      if (!grid[key] || grid[key].type === "side") {
        grid[key] = { dir: bDir, type: "arrow" };
        perpendicularDirs(bDir).forEach((pDir) => {
          const sK = `${tx + DIR_MAP[pDir].dx},${ty + DIR_MAP[pDir].dy}`;
          if (!grid[sK])
            grid[sK] = {
              dir: bDir,
              type: "side",
              color: randomColor(),
              label: randomLetter(),
              span: 1,
              bid: `s_${tx}_${ty}_${pDir}`,
              roadSides: i === 1 ? [oppositeDir(pDir), oppositeDir(bDir)] : [oppositeDir(pDir)],
            };
        });
      }
    }
  });
}
