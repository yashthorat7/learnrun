import * as THREE from "three";
import { box } from "@/lib/game/three/geometry";
import { MAT_ROAD, MAT_TRIM, MAT_WHEEL, MAT_GLASS, getBannerMat } from "@/lib/game/three/materials";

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
    const leg = new THREE.Mesh(box(1.5, 9, 1.5), MAT_TRIM);
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    leg.position.set(Math.cos(angle) * 4, 4.5, Math.sin(angle) * 4);
    leg.castShadow = true;
    g.add(leg);
  }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.5, 5, 12), MAT_TRIM);
  roof.position.y = 23.5;
  g.add(roof);
  return g;
}

export function buildAdBanner(): THREE.Group {
  const g = new THREE.Group();
  const size = 20,
    t = 0.5;
  const board = new THREE.Mesh(box(size, size, t), MAT_ROAD);
  board.position.y = size / 2 + 3;
  board.castShadow = true;
  g.add(board);
  const screen = new THREE.Mesh(box(size - 2, size - 2, t + 0.2), [
    MAT_GLASS,
    MAT_GLASS,
    MAT_GLASS,
    MAT_GLASS,
    getBannerMat(),
    getBannerMat(),
  ]);
  screen.position.y = size / 2 + 3;
  g.add(screen);
  const leg = new THREE.Mesh(box(1.5, 3, 1.5), MAT_TRIM);
  [
    [-8, 1.5, 0],
    [8, 1.5, 0],
  ].forEach((p) => {
    const l = leg.clone();
    l.position.set(p[0], p[1], p[2]);
    g.add(l);
  });
  return g;
}
