import { GRID_SIZE as G, BUILDING_GAP, INTER_BUILDING_GAP, FOOTPATH_WIDTH } from "@/lib/game/constants";
import { Direction } from "@/lib/game/types";

export function getBuildingLayout(span: number, spanDir: Direction, roadSides: Direction[]) {
  const footprint = G - BUILDING_GAP,
    isZ = spanDir === "w" || spanDir === "s";
  const totalW = isZ ? footprint : footprint + (span - 1) * G,
    totalD = isZ ? footprint + (span - 1) * G : footprint;
  let towerW = totalW - INTER_BUILDING_GAP * 2,
    towerD = totalD - INTER_BUILDING_GAP * 2,
    offX = 0,
    offZ = 0;
  roadSides.forEach((s) => {
    if (s === "w") {
      towerD -= FOOTPATH_WIDTH;
      offZ += FOOTPATH_WIDTH / 2;
    } else if (s === "s") {
      towerD -= FOOTPATH_WIDTH;
      offZ -= FOOTPATH_WIDTH / 2;
    } else if (s === "a") {
      towerW -= FOOTPATH_WIDTH;
      offX += FOOTPATH_WIDTH / 2;
    } else if (s === "d") {
      towerW -= FOOTPATH_WIDTH;
      offX -= FOOTPATH_WIDTH / 2;
    }
  });
  return { totalW, totalD, towerW, towerD, offX, offZ };
}

export function getPropDetails(isStation: boolean, isCorner: boolean) {
  if (isStation) return { hasProp: false, propType: null };
  const hasProp = isCorner ? Math.random() > 0.4 : Math.random() < 0.33;
  const propType = hasProp ? Math.floor(Math.random() * (isCorner ? 3 : 2)) : null;
  return { hasProp, propType };
}
