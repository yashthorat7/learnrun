import * as THREE from "three";
import { box } from "@/lib/game/three/geometry";
import { MAT_TRIM, MAT_FOOTPATH, MAT_GLASS, MAT_STATION } from "@/lib/game/three/materials";

export function buildGasStation(towerW: number, towerD: number): THREE.Group {
  const g = new THREE.Group();
  const island = new THREE.Mesh(box(towerW * 0.8, 1, towerD * 0.8), MAT_FOOTPATH);
  island.position.y = 0.5;
  island.receiveShadow = true;
  g.add(island);
  const canopy = new THREE.Mesh(box(towerW + 6, 2, towerD + 6), MAT_STATION);
  canopy.position.y = 20;
  canopy.castShadow = true;
  g.add(canopy);
  const px = (towerW + 6 - 6) / 2,
    pz = (towerD + 6 - 6) / 2;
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
  const numPumps = 2,
    iW = towerW * 0.8,
    spacing = iW / (numPumps + 1);
  for (let i = 0; i < numPumps; i++) {
    const x = -iW / 2 + (i + 1) * spacing,
      pump = new THREE.Group();
    pump.position.set(x, 1, 0);
    const body = new THREE.Mesh(box(3, 8, 3), MAT_TRIM);
    body.position.y = 4;
    body.castShadow = true;
    pump.add(body);
    const screen = new THREE.Mesh(box(2.6, 2, 3.2), MAT_GLASS);
    screen.position.y = 6.5;
    pump.add(screen);
    const nozzle = new THREE.Mesh(box(1, 4, 1), MAT_STATION);
    nozzle.position.set(1.5, 4, 0);
    pump.add(nozzle);
    g.add(pump);
  }
  const kiosk = new THREE.Mesh(box(8, 12, 8), MAT_STATION);
  kiosk.position.set(0, 6, -towerD / 2 + 4);
  kiosk.castShadow = true;
  g.add(kiosk);
  return g;
}

export function buildDoorEntrance(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group(),
    doorW = 5 + Math.random() * 6,
    doorH = 8.5 + Math.random() * 4.5,
    frameT = 0.6 + Math.random() * 0.6;
  const panel = new THREE.Mesh(box(doorW, doorH, 0.4), mat);
  panel.position.set(0, doorH / 2, 0);
  g.add(panel);
  const frame = new THREE.Mesh(box(frameT, doorH, 0.8), mat);
  const left = frame.clone();
  left.position.set(-doorW / 2 - frameT / 2, doorH / 2, 0);
  g.add(left);
  const right = frame.clone();
  right.position.set(doorW / 2 + frameT / 2, doorH / 2, 0);
  g.add(right);
  const top = new THREE.Mesh(box(doorW + frameT * 2, frameT, 0.8), mat);
  top.position.set(0, doorH + frameT / 2, 0);
  g.add(top);
  g.traverse((c) => {
    if (c instanceof THREE.Mesh) {
      c.castShadow = c.receiveShadow = true;
    }
  });
  return g;
}
