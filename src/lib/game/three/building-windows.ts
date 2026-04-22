import * as THREE from "three";
import { box } from "@/lib/game/three/geometry";
import { ROAD_Y, FOOTPATH_H } from "@/lib/game/constants";
import { Direction } from "@/lib/game/types";

export function addWindows(
  g: THREE.Group,
  towerW: number,
  towerD: number,
  bH: number,
  offX: number,
  offZ: number,
  mat: THREE.Material,
  roadSides: Direction[],
  main: Direction,
) {
  const winW = 10 + Math.random() * 4,
    winH = 5 + Math.random() * 3,
    numF = Math.min(2, Math.max(1, Math.floor((bH - FOOTPATH_H) / (winH + 8))));
  roadSides.forEach((side) => {
    const w = side === "w" || side === "s" ? towerW : towerD,
      center = w < winW * 2 + 16,
      cols = center ? 1 : 2,
      xO = (Math.max(8, w - 2 * winW) * 0.5) / 2 + winW / 2;
    for (let f = 0; f < numF; f++) {
      const yB = FOOTPATH_H + 5 + f * (winH + 8) + winH / 2;
      if (yB + winH / 2 > bH - 2) break;
      for (let c = 0; c < cols; c++) {
        if (center && f === 0 && side === main) continue;
        const win = new THREE.Mesh(box(winW, winH, 0.6), mat),
          xP = center ? 0 : c === 0 ? -xO : xO;
        if (side === "w") {
          win.position.set(offX + xP, ROAD_Y + yB, offZ - towerD / 2);
          win.rotation.y = Math.PI;
        } else if (side === "s") {
          win.position.set(offX + xP, ROAD_Y + yB, offZ + towerD / 2);
          win.rotation.y = 0;
        } else if (side === "a") {
          win.position.set(offX - towerW / 2, ROAD_Y + yB, offZ + xP);
          win.rotation.y = -Math.PI / 2;
        } else if (side === "d") {
          win.position.set(offX + towerW / 2, ROAD_Y + yB, offZ + xP);
          win.rotation.y = Math.PI / 2;
        }
        g.add(win);
      }
    }
  });
}
