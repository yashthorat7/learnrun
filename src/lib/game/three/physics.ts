import { Direction, WorldGrid } from "../types";
import { GRID_SIZE as G, FOOTPATH_WIDTH, DIR_MAP, CAR_W, CAR_L, MIN_TURN_ANGLE } from "../constants";

export function isOnFootpath(wx: number, wz: number, blocks: WorldGrid): boolean {
  const bx = Math.round(wx / G) * G;
  const bz = Math.round(wz / G) * G;

  for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
      const cx = bx + dx * G;
      const cz = bz + dz * G;
      const data = blocks[`${cx},${cz}`];
      if (data?.type === "side") {
        const span = data.span || 1;
        const spanDir = data.spanDir || "w";
        const roadSides = data.roadSides || [];
        const isZSpan = spanDir === "w" || spanDir === "s";
        const totalW = isZSpan ? G : G + (span - 1) * G;
        const totalD = isZSpan ? G + (span - 1) * G : G;

        let centerX = cx;
        let centerZ = cz;
        if (span > 1) {
          const shift = ((span - 1) * G) / 2;
          const { dx: sdx, dy: sdz } = DIR_MAP[spanDir];
          centerX += (sdx / G) * shift;
          centerZ += (sdz / G) * shift;
        }

        let fpW = totalW;
        let fpD = totalD;
        let offX = 0;
        let offZ = 0;
        for (const side of roadSides) {
          if (side === "w") {
            fpD -= FOOTPATH_WIDTH;
            offZ += FOOTPATH_WIDTH / 2;
          } else if (side === "s") {
            fpD -= FOOTPATH_WIDTH;
            offZ -= FOOTPATH_WIDTH / 2;
          } else if (side === "a") {
            fpW -= FOOTPATH_WIDTH;
            offX += FOOTPATH_WIDTH / 2;
          } else if (side === "d") {
            fpW -= FOOTPATH_WIDTH;
            offX -= FOOTPATH_WIDTH / 2;
          }
        }

        const fpMinX = centerX + offX - fpW / 2;
        const fpMaxX = centerX + offX + fpW / 2;
        const fpMinZ = centerZ + offZ - fpD / 2;
        const fpMaxZ = centerZ + offZ + fpD / 2;

        if (wx >= fpMinX && wx <= fpMaxX && wz >= fpMinZ && wz <= fpMaxZ) return true;
      }
    }
  }
  return false;
}

export function isColliding(wx: number, wz: number, blocks: WorldGrid, s: any): boolean {
  const carHalfW = CAR_W * 0.4;
  const carHalfL = CAR_L * 0.4;

  if (s.blockingAxis && s.blockingVal !== null) {
    const val = s.blockingAxis === "x" ? wx : wz;
    const ortho = s.blockingAxis === "x" ? wz : wx;
    const hSize = s.blockingAxis === "x" ? carHalfW : carHalfL;
    const isWithinOrtho =
      ortho + (s.blockingAxis === "z" ? carHalfW : carHalfL) > s.blockingOrthoMin! &&
      ortho - (s.blockingAxis === "z" ? carHalfW : carHalfL) < s.blockingOrthoMax!;
    if (isWithinOrtho) {
      if (s.blockingDir === 1 && val + hSize > s.blockingVal) return true;
      if (s.blockingDir === -1 && val - hSize < s.blockingVal) return true;
    }
  }

  const bx = Math.round(wx / G) * G;
  const bz = Math.round(wz / G) * G;

  for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
      const cx = bx + dx * G;
      const cz = bz + dz * G;
      const data = blocks[`${cx},${cz}`];
      if (data?.type === "side") {
        const span = data.span || 1;
        const spanDir = data.spanDir || "w";
        const roadSides = data.roadSides || [];
        const isZSpan = spanDir === "w" || spanDir === "s";
        const totalW = isZSpan ? G : G + (span - 1) * G;
        const totalD = isZSpan ? G + (span - 1) * G : G;

        let centerX = cx;
        let centerZ = cz;
        if (span > 1) {
          const shift = ((span - 1) * G) / 2;
          const { dx: sdx, dy: sdz } = DIR_MAP[spanDir];
          centerX += (sdx / G) * shift;
          centerZ += (sdz / G) * shift;
        }

        let towerW = totalW - 2;
        let towerD = totalD - 2;
        let offX = 0;
        let offZ = 0;
        for (const side of roadSides) {
          if (side === "w") {
            towerD -= FOOTPATH_WIDTH;
            offZ += FOOTPATH_WIDTH / 2;
          } else if (side === "s") {
            towerD -= FOOTPATH_WIDTH;
            offZ -= FOOTPATH_WIDTH / 2;
          } else if (side === "a") {
            towerW -= FOOTPATH_WIDTH;
            offX += FOOTPATH_WIDTH / 2;
          } else if (side === "d") {
            towerW -= FOOTPATH_WIDTH;
            offX -= FOOTPATH_WIDTH / 2;
          }
        }

        const minX = centerX + offX - towerW / 2;
        const maxX = centerX + offX + towerW / 2;
        const minZ = centerZ + offZ - towerD / 2;
        const maxZ = centerZ + offZ + towerD / 2;

        if (wx + carHalfW > minX && wx - carHalfW < maxX && wz + carHalfL > minZ && wz - carHalfL < maxZ) return true;
      }
    }
  }
  return false;
}

export function toCardinal(deg: number): Direction {
  const a = ((deg % 360) + 360) % 360;
  if (a >= 315 || a < 45) return "d";
  if (a < 135) return "s";
  if (a < 225) return "a";
  return "w";
}

export function canTurn(currentAngle: number, targetAngle: number): boolean {
  const diff = Math.abs(((targetAngle - currentAngle + 180) % 360) - 180);
  return diff < 180 - MIN_TURN_ANGLE;
}
