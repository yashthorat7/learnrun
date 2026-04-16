import * as THREE from "three";
import { box, createRoundedRectShape } from "@/lib/game/three/geometry";
import {
  MAT_ROAD,
  MAT_FOOTPATH,
  MAT_TRIM,
  MAT_WHEEL,
  MAT_GLASS,
  MAT_STATION,
  getBuildingMat,
  MAT_DOOR_FRAME,
  MAT_DOOR_GLASS,
  getBannerMat,
} from "@/lib/game/three/materials";
import {
  GRID_SIZE as G,
  ROAD_Y,
  FOOTPATH_WIDTH,
  INTER_BUILDING_GAP,
  BUILDING_GAP,
  BUILDING_H_MIN,
  BUILDING_H_MAX,
  FOOTPATH_H,
  STATION_H,
} from "@/lib/game/constants";
import type { Direction } from "@/lib/game/types";

function getBannerMaterial(): THREE.Material {
  return getBannerMat();
}

export function buildACUnit(): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(box(12, 10, 12), MAT_TRIM);
  base.position.y = 5;
  base.castShadow = true;
  g.add(base);
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 1.5, 12), MAT_WHEEL);
  fan.position.y = 10.5;
  g.add(fan);
  return g;
}
export function buildWaterTank(): THREE.Group {
  const g = new THREE.Group();
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(6, 5.5, 14, 12), MAT_TRIM);
  tank.position.y = 14;
  tank.castShadow = true;
  g.add(tank);
  for (let i = 0; i < 4; i++) {
    const leg = new THREE.Mesh(box(1.5, 9, 1.5), MAT_STATION);
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    leg.position.set(Math.cos(angle) * 4, 4.5, Math.sin(angle) * 4);
    leg.castShadow = true;
    g.add(leg);
  }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.5, 5, 12), MAT_STATION);
  roof.position.y = 23.5;
  g.add(roof);
  return g;
}
export function buildAdBanner(): THREE.Group {
  const g = new THREE.Group();
  const boardSizeW = 20;
  const boardSizeH = boardSizeW;
  const boardT = 0.5;
  const board = new THREE.Mesh(box(boardSizeW, boardSizeH, boardT), MAT_ROAD);
  board.position.y = boardSizeH / 2 + 3;
  board.castShadow = true;
  g.add(board);
  const bannerMat = getBannerMaterial() as any;
  const screenMaterials = [MAT_GLASS, MAT_GLASS, MAT_GLASS, MAT_GLASS, bannerMat, bannerMat];
  const screen = new THREE.Mesh(box(boardSizeW - 2, boardSizeH - 2, boardT + 0.2), screenMaterials);
  screen.position.y = boardSizeH / 2 + 3;
  g.add(screen);
  for (const sx of [-8, 8]) {
    const leg = new THREE.Mesh(box(1.5, 3, 1.5), MAT_TRIM);
    leg.position.set(sx, 1.5, 0);
    g.add(leg);
  }
  return g;
}
export function buildGasStation(towerW: number, towerD: number): THREE.Group {
  const g = new THREE.Group();
  const islandW = towerW * 0.8;
  const islandD = towerD * 0.8;
  const island = new THREE.Mesh(box(islandW, 1, islandD), MAT_FOOTPATH);
  island.position.y = 0.5;
  island.receiveShadow = true;
  g.add(island);
  const canopyW = towerW + 6;
  const canopyD = towerD + 6;
  const canopy = new THREE.Mesh(box(canopyW, 2, canopyD), MAT_STATION);
  canopy.position.y = 20;
  canopy.castShadow = true;
  g.add(canopy);
  const px = (canopyW - 6) / 2;
  const pz = (canopyD - 6) / 2;
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].forEach(([sx, sz]) => {
    const pillar = new THREE.Mesh(box(1.5, 20, 1.5), MAT_TRIM);
    pillar.position.set(sx * px, 10, sz * pz);
    pillar.castShadow = true;
    g.add(pillar);
  });
  const numPumps = 2;
  const pumpSpacing = islandW / (numPumps + 1);
  for (let i = 0; i < numPumps; i++) {
    const xPos = -islandW / 2 + (i + 1) * pumpSpacing;
    const pumpGroup = new THREE.Group();
    pumpGroup.position.set(xPos, 1, 0);
    const pumpBody = new THREE.Mesh(box(3, 8, 3), MAT_TRIM);
    pumpBody.position.y = 4;
    pumpBody.castShadow = true;
    pumpGroup.add(pumpBody);
    const pumpScreen = new THREE.Mesh(box(2.6, 2, 3.2), MAT_GLASS);
    pumpScreen.position.y = 6.5;
    pumpGroup.add(pumpScreen);
    const pumpNozzle = new THREE.Mesh(box(1, 4, 1), MAT_STATION);
    pumpNozzle.position.set(1.5, 4, 0);
    pumpGroup.add(pumpNozzle);
    g.add(pumpGroup);
  }
  const kiosk = new THREE.Mesh(box(8, 12, 8), MAT_STATION);
  kiosk.position.set(0, 6, -towerD / 2 + 4);
  kiosk.castShadow = true;
  g.add(kiosk);
  return g;
}
export function buildDoorEntrance(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const doorW = 5 + Math.random() * 6;
  const doorH = 8.5 + Math.random() * 4.5;
  const frameT = 0.6 + Math.random() * 0.6;
  const frameDepth = 0.8;
  const panel = new THREE.Mesh(box(doorW, doorH, 0.4), mat);
  panel.position.set(0, doorH / 2, 0);
  g.add(panel);
  const leftF = new THREE.Mesh(box(frameT, doorH, frameDepth), mat);
  leftF.position.set(-doorW / 2 - frameT / 2, doorH / 2, 0);
  g.add(leftF);
  const rightF = new THREE.Mesh(box(frameT, doorH, frameDepth), mat);
  rightF.position.set(doorW / 2 + frameT / 2, doorH / 2, 0);
  g.add(rightF);
  const topF = new THREE.Mesh(box(doorW + frameT * 2, frameT, frameDepth), mat);
  topF.position.set(0, doorH + frameT / 2, 0);
  g.add(topF);
  g.traverse((c) => {
    if (c instanceof THREE.Mesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
  return g;
}
export function buildBuildingMesh(
  color: string,
  isStation: boolean,
  span: number = 1,
  spanDir: Direction = "w",
  roadSides: Direction[] = ["w"],
  angleToCar: number = 0,
): THREE.Group {
  const g = new THREE.Group();
  const mat = isStation ? MAT_STATION : getBuildingMat(color);
  const footprint = G - BUILDING_GAP;
  const isZSpan = spanDir === "w" || spanDir === "s";
  const totalFootprintW = isZSpan ? footprint : footprint + (span - 1) * G;
  const totalFootprintD = isZSpan ? footprint + (span - 1) * G : footprint;
  const corners = {
    tl: roadSides.includes("w") && roadSides.includes("a"),
    tr: roadSides.includes("w") && roadSides.includes("d"),
    bl: roadSides.includes("s") && roadSides.includes("a"),
    br: roadSides.includes("s") && roadSides.includes("d"),
  };
  const cornerRadius = G * 0.15;
  const totalW = (isZSpan ? G : G + (span - 1) * G) + 1.0;
  const totalD = (isZSpan ? G + (span - 1) * G : G) + 1.0;
  const fillerGeo = box(totalW, 0.1, totalD);
  const fillerMesh = new THREE.Mesh(fillerGeo, MAT_ROAD);
  fillerMesh.position.y = ROAD_Y - 0.05;
  fillerMesh.receiveShadow = true;
  g.add(fillerMesh);
  const fpShape = createRoundedRectShape(totalFootprintW, totalFootprintD, cornerRadius, corners);
  const fpGeo = new THREE.ExtrudeGeometry(fpShape, { depth: FOOTPATH_H, bevelEnabled: false, curveSegments: 12 });
  fpGeo.rotateX(-Math.PI / 2);
  const footpathBase = new THREE.Mesh(fpGeo, MAT_FOOTPATH);
  footpathBase.position.y = ROAD_Y;
  footpathBase.receiveShadow = true;
  g.add(footpathBase);
  let towerW = totalFootprintW - INTER_BUILDING_GAP * 2;
  let towerD = totalFootprintD - INTER_BUILDING_GAP * 2;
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
  const isCorner = roadSides.length >= 2;
  let hasProp = false;
  let propType: number | null = null;
  if (!isStation) {
    if (isCorner) {
      if (Math.random() > 0.4) {
        hasProp = true;
        propType = Math.floor(Math.random() * 3);
      }
    } else {
      if (Math.random() < 0.33) {
        hasProp = true;
        propType = Math.floor(Math.random() * 2);
      }
    }
  }
  const minPermittedHeight = isCorner ? 15 : BUILDING_H_MIN;
  let bH;
  if (isStation) {
    bH = STATION_H;
  } else if (hasProp && propType === 2) {
    bH = minPermittedHeight + Math.random() * 4;
  } else {
    const maxH = hasProp ? minPermittedHeight + (BUILDING_H_MAX - minPermittedHeight) * 0.5 : BUILDING_H_MAX;
    bH = minPermittedHeight + Math.random() * (maxH - minPermittedHeight);
  }
  const towerRadius = Math.max(0.5, cornerRadius - FOOTPATH_WIDTH);
  let tower;
  if (isStation) {
    tower = buildGasStation(towerW, towerD);
  } else {
    const tShape = createRoundedRectShape(towerW, towerD, towerRadius, corners);
    const tGeo = new THREE.ExtrudeGeometry(tShape, { depth: bH, bevelEnabled: false, curveSegments: 12 });
    tGeo.rotateX(-Math.PI / 2);
    tower = new THREE.Mesh(tGeo, mat);
  }
  tower.position.set(offX, ROAD_Y + FOOTPATH_H, offZ);
  if (tower instanceof THREE.Mesh) {
    tower.castShadow = true;
    tower.receiveShadow = true;
  }
  g.add(tower);
  if (hasProp && propType !== null) {
    let prop: THREE.Group;
    if (propType === 0) {
      prop = buildWaterTank();
      prop.position.set(offX, ROAD_Y + FOOTPATH_H + bH, offZ);
      g.add(prop);
    } else if (propType === 1) {
      prop = buildACUnit();
      prop.position.set(offX, ROAD_Y + FOOTPATH_H + bH, offZ);
      g.add(prop);
    } else {
      prop = buildAdBanner();
      prop.rotation.y = angleToCar;
      prop.position.set(offX, ROAD_Y + FOOTPATH_H + bH, offZ);
      g.add(prop);
    }
  }
  if (!isStation && roadSides.length > 0) {
    const mainSide = roadSides[0];
    const door = buildDoorEntrance(mat);
    if (mainSide === "w") {
      door.position.set(offX, ROAD_Y + FOOTPATH_H, offZ - towerD / 2);
      door.rotation.y = Math.PI;
    } else if (mainSide === "s") {
      door.position.set(offX, ROAD_Y + FOOTPATH_H, offZ + towerD / 2);
      door.rotation.y = 0;
    } else if (mainSide === "a") {
      door.position.set(offX - towerW / 2, ROAD_Y + FOOTPATH_H, offZ);
      door.rotation.y = -Math.PI / 2;
    } else if (mainSide === "d") {
      door.position.set(offX + towerW / 2, ROAD_Y + FOOTPATH_H, offZ);
      door.rotation.y = Math.PI / 2;
    }
    g.add(door);
    const winW = 10 + Math.random() * 4;
    const winH = 5 + Math.random() * 3;
    let numFloors = Math.floor((bH - FOOTPATH_H) / (winH + 8));
    if (numFloors > 2) numFloors = 2;
    if (numFloors < 1) numFloors = 1;
    roadSides.forEach((side) => {
      const w = side === "w" || side === "s" ? towerW : towerD;
      const centerLayout = w < winW * 2 + 16;
      const activeCols = centerLayout ? 1 : 2;
      const remainingForGap = Math.max(8, w - 2 * winW);
      const centerGap = remainingForGap * 0.5;
      const xOffset = centerGap / 2 + winW / 2;
      for (let f = 0; f < numFloors; f++) {
        const yBase = FOOTPATH_H + 5 + f * (winH + 8) + winH / 2;
        if (yBase + winH / 2 > bH - 2) break;
        for (let c = 0; c < activeCols; c++) {
          let xPos = 0;
          if (!centerLayout) {
            xPos = c === 0 ? -xOffset : xOffset;
          }
          if (centerLayout && f === 0 && side === mainSide) continue;
          const winPanel = new THREE.Mesh(box(winW, winH, 0.6), mat);
          if (side === "w") {
            winPanel.position.set(offX + xPos, ROAD_Y + yBase, offZ - towerD / 2);
            winPanel.rotation.y = Math.PI;
          } else if (side === "s") {
            winPanel.position.set(offX + xPos, ROAD_Y + yBase, offZ + towerD / 2);
            winPanel.rotation.y = 0;
          } else if (side === "a") {
            winPanel.position.set(offX - towerW / 2, ROAD_Y + yBase, offZ + xPos);
            winPanel.rotation.y = -Math.PI / 2;
          } else if (side === "d") {
            winPanel.position.set(offX + towerW / 2, ROAD_Y + yBase, offZ + xPos);
            winPanel.rotation.y = Math.PI / 2;
          }
          g.add(winPanel);
        }
      }
    });
  }
  return g;
}
