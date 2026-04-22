import { Direction, WorldGrid } from "@/lib/game/types";
import { GRID_SIZE, DIR_MAP } from "@/lib/game/constants";
import { perpendicularDirs } from "./world-utils";
import {
  placeBuildingLine,
  placeJunctionLandmarks,
  forcePlaceStationBlock,
  placeJunctionArms,
} from "./world-placement";

export function spawnRoadSegment(
  prev: WorldGrid,
  startX: number,
  startY: number,
  dir: Direction,
  isCheckpoint = false,
): WorldGrid {
  const grid = { ...prev },
    { dx, dy } = DIR_MAP[dir],
    count = Math.floor(Math.random() * 7) + 6;
  for (let i = 1; i <= count; i++) {
    const k = `${startX + dx * i},${startY + dy * i}`;
    if (!grid[k] || grid[k].type === "side") grid[k] = { dir, type: "arrow" };
  }
  const jx = startX + dx * (count + 1),
    jy = startY + dy * (count + 1),
    jK = `${jx},${jy}`;
  if (!grid[jK] || grid[jK].type === "side") {
    grid[jK] = { dir, type: isCheckpoint ? "star" : "plus" };
    placeJunctionLandmarks(grid, jx, jy, dir);
    if (isCheckpoint)
      perpendicularDirs(dir).forEach((p) => forcePlaceStationBlock(grid, jx + DIR_MAP[p].dx, jy + DIR_MAP[p].dy, dir));
  }
  if (isCheckpoint) {
    for (let i = 1; i <= 5; i++) {
      const tx = jx + dx * i,
        ty = jy + dy * i,
        key = `${tx},${ty}`;
      if (!grid[key] || grid[key].type === "side") {
        grid[key] = { dir, type: "arrow" };
        perpendicularDirs(dir).forEach((p) =>
          forcePlaceStationBlock(grid, tx + DIR_MAP[p].dx, ty + DIR_MAP[p].dy, dir),
        );
      }
    }
  } else placeJunctionArms(grid, jx, jy, dir);
  perpendicularDirs(dir).forEach((p) => placeBuildingLine(grid, startX, startY, count, dir, p));
  return grid;
}

export function cullDistantBlocks(grid: WorldGrid, playerX: number, playerY: number, heading: Direction): WorldGrid {
  const visibleBIDs = new Set<string>(),
    entries: [string, boolean][] = [];
  for (const [key, val] of Object.entries(grid)) {
    const [bx, by] = key.split(",").map(Number),
      relX = (bx - playerX) / GRID_SIZE,
      relY = (by - playerY) / GRID_SIZE;
    let fwd = 0,
      lat = 0;
    if (heading === "w") {
      fwd = -relY;
      lat = Math.abs(relX);
    } else if (heading === "s") {
      fwd = relY;
      lat = Math.abs(relX);
    } else if (heading === "a") {
      fwd = -relX;
      lat = Math.abs(relY);
    } else {
      fwd = relX;
      lat = Math.abs(relY);
    }
    const vis = fwd <= 35 && fwd >= -3.5 && lat <= 25;
    if (vis && val.bid) visibleBIDs.add(val.bid);
    entries.push([key, vis]);
  }
  const cleaned: WorldGrid = {};
  for (const [key, vis] of entries) {
    const val = grid[key];
    if (vis || (val.bid && visibleBIDs.has(val.bid))) cleaned[key] = val;
  }
  return cleaned;
}
