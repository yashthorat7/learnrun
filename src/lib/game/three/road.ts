import * as THREE from "three";
import { box } from "@/lib/game/three/geometry";
import { MAT_ROAD, MAT_ROAD_STAR, MAT_ROAD_PLUS, MAT_STRIP } from "@/lib/game/three/materials";
import { GRID_SIZE as G, ROAD_Y } from "@/lib/game/constants";
import type { Direction } from "@/lib/game/types";
export function buildRoadTile(
  type: "arrow" | "plus" | "star" | "straight" | "corner" | "t" | "end" | "cross" | "side",
): THREE.Group {
  const g = new THREE.Group();
  const mat = type === "star" ? MAT_ROAD_STAR : type === "plus" ? MAT_ROAD_PLUS : MAT_ROAD;
  const slab = new THREE.Mesh(box(G, 0.2, G), mat);
  slab.position.y = ROAD_Y;
  slab.receiveShadow = true;
  g.add(slab);
  if (type === "arrow") {
    for (const zOff of [-G / 3, 0, G / 3]) {
      const strip = new THREE.Mesh(box(0.8, 0.25, G / 5), MAT_STRIP);
      strip.position.set(0, ROAD_Y + 0.05, zOff);
      strip.receiveShadow = true;
      g.add(strip);
    }
  }
  return g;
}
export function dirToRotation(dir: Direction): number {
  switch (dir) {
    case "w":
      return 0;
    case "d":
      return -Math.PI / 2;
    case "s":
      return Math.PI;
    case "a":
      return Math.PI / 2;
  }
}
