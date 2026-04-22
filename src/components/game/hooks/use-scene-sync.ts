import { useEffect, MutableRefObject } from "react";
import * as THREE from "three";
import { GRID_SIZE as G, DIR_MAP } from "@/lib/game/constants";
import { WorldGrid } from "@/lib/game/types";
import { buildRoadTile, dirToRotation } from "@/lib/game/three/road";
import { buildBuildingMesh } from "@/lib/game/three/building";

export function useSceneSync(
  sceneRef: MutableRefObject<THREE.Scene | null>,
  roadBlocks: WorldGrid,
  meshMapRef: MutableRefObject<Map<string, THREE.Object3D>>,
) {
  useEffect(() => {
    const scene = sceneRef.current,
      map = meshMapRef.current;
    if (!scene) return;
    for (const [key, mesh] of map.entries()) {
      if (!roadBlocks[key]) {
        scene.remove(mesh);
        mesh.traverse((child) => {
          if (child instanceof THREE.Mesh && child.geometry) {
            child.geometry.dispose();
          }
        });
        map.delete(key);
      }
    }
    for (const [key, data] of Object.entries(roadBlocks)) {
      if (map.has(key)) continue;
      const [bx, bz] = key.split(",").map(Number);
      let mesh: THREE.Object3D;
      if (data.type === "side") {
        if (data.isBody) continue;
        let cx = bx,
          cz = bz;
        const span = data.span || 1;
        if (span > 1) {
          const shift = ((span - 1) * G) / 2,
            { dx, dy: dz } = DIR_MAP[data.spanDir || "w"];
          cx += (dx / G) * shift;
          cz += (dz / G) * shift;
        }
        mesh = buildBuildingMesh(
          data.color || "#3B82F6",
          data.color === "#050505",
          span,
          data.spanDir || "w",
          data.roadSides || ["w"],
          0,
        );
        mesh.position.set(cx, 0, cz);
      } else {
        mesh = buildRoadTile(data.type);
        mesh.rotation.y = dirToRotation(data.dir);
        mesh.position.set(bx, 0, bz);
      }
      scene.add(mesh);
      map.set(key, mesh);
    }
  }, [roadBlocks, sceneRef]);
}
