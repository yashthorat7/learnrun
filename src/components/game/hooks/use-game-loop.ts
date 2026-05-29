import { useEffect, MutableRefObject } from "react";
import * as THREE from "three";
import { GRID_SIZE as G, DIR_MAP } from "@/lib/game/constants";
import { Direction, WorldGrid, CarState } from "@/lib/game/types";
import { toCardinal } from "@/lib/game/three/physics";
import { updateCarPhysics, updateCamera } from "@/lib/game/three/car-physics";

interface LoopRefs {
  roadBlocks: WorldGrid;
  spawnRoadSegment: (x: number, y: number, dir: Direction) => void;
  onBlockChange: (bx: number, by: number) => void;
  onHeadingChange: (h: Direction) => void;
  isPaused: boolean;
}

export function useGameLoop(
  stateRef: MutableRefObject<CarState>,
  refs: MutableRefObject<LoopRefs>,
  threeRef: MutableRefObject<{
    renderer: THREE.WebGLRenderer | null;
    scene: THREE.Scene | null;
    camera: THREE.PerspectiveCamera | null;
    sun: THREE.DirectionalLight | null;
    car: THREE.Object3D | null;
  }>,
  targetsRef: MutableRefObject<{ camTarget: THREE.Vector3; camPos: THREE.Vector3 }>,
) {
  useEffect(() => {
    let animId: number,
      lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current,
        r = refs.current;
      updateCarPhysics(s, dt, r.roadBlocks, r.isPaused);
      window.dispatchEvent(new CustomEvent("car-move", { detail: { x: s.x, z: s.z } }));

      const { renderer, scene, camera, sun, car } = threeRef.current;
      const { camTarget, camPos } = targetsRef.current;

      if (car) {
        car.position.set(s.x, s.y, s.z);
        car.rotation.y = -(s.angle * Math.PI) / 180;
        const inner = car.children[0];
        if (inner) {
          inner.rotation.x = s.tiltX;
          inner.rotation.z = s.tiltZ;
          const steer = (s.turnVel / 360) * 0.45;
          [0, 1].forEach((i) => {
            const w = inner.getObjectByName(`wheel_${i}`);
            if (w) {
              w.rotation.y = steer;
              w.rotation.z = 0;
            }
          });
          [0, 1, 2, 3].forEach((i) => {
            const w = inner.getObjectByName(`wheel_${i}`);
            if (w) w.rotation.x = s.wheelRot;
          });
        }
      }
      const lx = Math.round(s.x / G) * G,
        lz = Math.round(s.z / G) * G,
        h = toCardinal(s.angle);
      if (lx !== s.lastLogicX || lz !== s.lastLogicZ || h !== s.lastHeading) {
        if (lx !== s.lastLogicX || lz !== s.lastLogicZ) {
          const dx = lx - s.lastLogicX,
            dz = lz - s.lastLogicZ;
          s.pendingSealAxis = dx !== 0 ? "x" : "z";
          s.pendingSealVal = dx !== 0 ? (lx + s.lastLogicX) / 2 : (lz + s.lastLogicZ) / 2;
          s.pendingSealDir = (dx !== 0 ? dx : dz) > 0 ? -1 : 1;
          s.pendingSealOrthoMin = (dx !== 0 ? lz : lx) - 5.0 * G;
          s.pendingSealOrthoMax = (dx !== 0 ? lz : lx) + 5.0 * G;
          s.lastLogicX = lx;
          s.lastLogicZ = lz;
          r.onBlockChange(lx, lz);
          const block = r.roadBlocks[`${lx},${lz}`];
          if (block?.type === "arrow" && block.dir) {
            const { dx: adx, dy: ady } = DIR_MAP[block.dir];
            let hasJ = false;
            for (let i = 1; i <= 15; i++)
              if (["plus", "star"].includes(r.roadBlocks[`${lx + adx * i},${lz + ady * i}`]?.type)) {
                hasJ = true;
                break;
              }
            if (!hasJ) r.spawnRoadSegment(lx, lz, block.dir);
          }
        }
        if (h !== s.lastHeading) {
          s.lastHeading = h;
          r.onHeadingChange(h);
        }
      }
      if (s.pendingSealAxis) {
        const v = s.pendingSealAxis === "x" ? s.x : s.z,
          off = (s.pendingSealAxis === "x" ? 9 : 14) * 0.45,
          edge = v + (s.pendingSealDir === 1 ? off : -off);
        if (
          (s.pendingSealDir === 1 && edge < s.pendingSealVal!) ||
          (s.pendingSealDir === -1 && edge > s.pendingSealVal!)
        ) {
          s.blockingAxis = s.pendingSealAxis;
          s.blockingVal = s.pendingSealVal;
          s.blockingDir = s.pendingSealDir;
          s.blockingOrthoMin = s.pendingSealOrthoMin;
          s.blockingOrthoMax = s.pendingSealOrthoMax;
          s.pendingSealAxis = null;
        }
      }
      if (camera) updateCamera(s, camera, camTarget, camPos);
      if (sun) {
        sun.position.set(s.x + G * 6, G * 10, s.z + G * 8);
        sun.target.position.set(s.x, 0, s.z);
      }
      if (renderer && scene && camera) renderer.render(scene, camera);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [threeRef, stateRef, refs, targetsRef]);
}
