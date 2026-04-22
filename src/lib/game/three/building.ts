import * as THREE from "three";
import { box, createRoundedRectShape } from "@/lib/game/three/geometry";
import { MAT_ROAD, MAT_FOOTPATH, MAT_STATION, getBuildingMat } from "@/lib/game/three/materials";
import { GRID_SIZE as G, ROAD_Y, FOOTPATH_H, BUILDING_H_MIN, BUILDING_H_MAX, STATION_H } from "@/lib/game/constants";
import { Direction } from "@/lib/game/types";
import { buildACUnit, buildWaterTank, buildAdBanner } from "./building-props";
import { buildGasStation, buildDoorEntrance } from "./building-station";
import { getBuildingLayout, getPropDetails } from "./building-geometry";
import { addWindows } from "./building-windows";

export function buildBuildingMesh(
  color: string,
  isStation: boolean,
  span = 1,
  spanDir: Direction = "w",
  roadSides: Direction[] = ["w"],
  angleToCar = 0,
): THREE.Group {
  const g = new THREE.Group(),
    mat = isStation ? MAT_STATION : getBuildingMat(color);
  const { totalW, totalD, towerW, towerD, offX, offZ } = getBuildingLayout(span, spanDir, roadSides);
  const fpCorners = {
    tl: roadSides.includes("w") && roadSides.includes("a"),
    tr: roadSides.includes("w") && roadSides.includes("d"),
    bl: roadSides.includes("s") && roadSides.includes("a"),
    br: roadSides.includes("s") && roadSides.includes("d"),
  };
  const tCorners = { tl: false, tr: false, bl: false, br: false };

  const filler = new THREE.Mesh(box(totalW + 1, 0.1, totalD + 1), MAT_ROAD);
  filler.position.y = ROAD_Y - 0.05;
  filler.receiveShadow = true;
  g.add(filler);

  const fpShape = createRoundedRectShape(totalW, totalD, G * 0.15, fpCorners),
    fpGeo = new THREE.ExtrudeGeometry(fpShape, { depth: FOOTPATH_H, bevelEnabled: false, curveSegments: 12 });
  fpGeo.rotateX(-Math.PI / 2);
  const fp = new THREE.Mesh(fpGeo, MAT_FOOTPATH);
  fp.position.y = ROAD_Y;
  fp.receiveShadow = true;
  g.add(fp);

  const isCorner = roadSides.length >= 2,
    { hasProp, propType } = getPropDetails(isStation, isCorner);
  const minH = isCorner ? 15 : BUILDING_H_MIN,
    bH = isStation
      ? STATION_H
      : hasProp && propType === 2
        ? minH + Math.random() * 4
        : minH + Math.random() * ((hasProp ? minH + (BUILDING_H_MAX - minH) * 0.5 : BUILDING_H_MAX) - minH);

  let tower;
  if (isStation) tower = buildGasStation(towerW, towerD);
  else {
    const tShape = createRoundedRectShape(towerW, towerD, Math.max(0.5, G * 0.15 - 1.5), tCorners),
      tGeo = new THREE.ExtrudeGeometry(tShape, { depth: bH, bevelEnabled: false, curveSegments: 12 });
    tGeo.rotateX(-Math.PI / 2);
    tower = new THREE.Mesh(tGeo, mat);
  }
  tower.position.set(offX, ROAD_Y + FOOTPATH_H, offZ);
  if (tower instanceof THREE.Mesh) tower.castShadow = tower.receiveShadow = true;
  g.add(tower);

  if (hasProp && propType !== null) {
    let p;
    if (propType === 0) p = buildWaterTank();
    else if (propType === 1) p = buildACUnit();
    else {
      p = buildAdBanner();
      let dx = 0,
        dz = 0;
      roadSides.forEach((s) => {
        if (s === "w") dz -= 1;
        if (s === "s") dz += 1;
        if (s === "a") dx -= 1;
        if (s === "d") dx += 1;
      });
      p.rotation.y = Math.atan2(dx, dz);
    }
    p.position.set(offX, ROAD_Y + FOOTPATH_H + bH, offZ);
    g.add(p);
  }
  if (!isStation && roadSides.length > 0) {
    const main = roadSides[0],
      door = buildDoorEntrance(mat);
    if (main === "w") {
      door.position.set(offX, ROAD_Y + FOOTPATH_H, offZ - towerD / 2);
      door.rotation.y = Math.PI;
    } else if (main === "s") {
      door.position.set(offX, ROAD_Y + FOOTPATH_H, offZ + towerD / 2);
      door.rotation.y = 0;
    } else if (main === "a") {
      door.position.set(offX - towerW / 2, ROAD_Y + FOOTPATH_H, offZ);
      door.rotation.y = -Math.PI / 2;
    } else if (main === "d") {
      door.position.set(offX + towerW / 2, ROAD_Y + FOOTPATH_H, offZ);
      door.rotation.y = Math.PI / 2;
    }
    g.add(door);
    addWindows(g, towerW, towerD, bH, offX, offZ, mat, roadSides, main);
  }
  return g;
}
