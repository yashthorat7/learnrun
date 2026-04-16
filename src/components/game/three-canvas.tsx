"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { Direction, WorldGrid } from "@/lib/game/types";
import {
  GRID_SIZE as G,
  CAM_HEIGHT,
  CAM_BACK,
  CAM_LERP,
  MAX_SPEED,
  MIN_SPEED,
  ACCELERATION,
  BRAKE_DECEL,
  FRICTION,
  TURN_SPEED_DEG,
  SUSP_STIFFNESS,
  SUSP_DAMPING,
  DIR_MAP,
  WHEEL_R,
  WHEEL_OFFSET_X,
  CAR_L,
  FOOTPATH_H,
} from "@/lib/game/constants";
import { createRenderer, createScene, createCamera, createLighting } from "@/lib/game/three/scene";
import { buildCarMesh } from "@/lib/game/three/car";
import { buildRoadTile, dirToRotation } from "@/lib/game/three/road";
import { buildBuildingMesh } from "@/lib/game/three/building";
import { isOnFootpath, isColliding, toCardinal, canTurn } from "@/lib/game/three/physics";

interface ThreeCanvasProps {
  roadBlocks: WorldGrid;
  onBlockChange: (bx: number, by: number) => void;
  onHeadingChange: (h: Direction) => void;
  spawnRoadSegment: (x: number, y: number, dir: Direction) => void;
  isPaused: boolean;
}

interface CarState {
  x: number;
  z: number;
  angle: number;
  speed: number;
  keys: Record<string, boolean>;
  lastBlockX: number;
  lastBlockZ: number;
  lastHeading: Direction;
  tiltX: number;
  tiltZ: number;
  turnVel: number;
  pitchVel: number;
  rollVel: number;
  wheelRot: number;
  y: number;
  driftVel: number;
  onFootpath: boolean;
  lastOnFootpath: boolean;
  inStation: boolean;
  lastLogicX: number;
  lastLogicZ: number;
  blockingVal: number | null;
  blockingAxis: "x" | "z" | null;
  blockingDir: number | null;
  blockingOrthoMin: number | null;
  blockingOrthoMax: number | null;
  pendingSealVal: number | null;
  pendingSealAxis: "x" | "z" | null;
  pendingSealDir: number | null;
  pendingSealOrthoMin: number | null;
  pendingSealOrthoMax: number | null;
}

export function ThreeCanvas({
  roadBlocks,
  onBlockChange,
  onHeadingChange,
  spawnRoadSegment,
  isPaused,
}: ThreeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const carMeshRef = useRef<THREE.Group | null>(null);
  const meshMapRef = useRef<Map<string, THREE.Object3D>>(new Map());
  const camTargetRef = useRef(new THREE.Vector3());
  const camPosRef = useRef(new THREE.Vector3(0, CAM_HEIGHT, CAM_BACK));

  const stateRef = useRef<CarState>({
    x: 0,
    z: -G,
    angle: 270,
    speed: 0,
    keys: { w: false, a: false, d: false, s: false },
    lastBlockX: 0,
    lastBlockZ: 0,
    lastHeading: "w",
    tiltX: 0,
    tiltZ: 0,
    turnVel: 0,
    pitchVel: 0,
    rollVel: 0,
    wheelRot: 0,
    y: 0,
    driftVel: 0,
    onFootpath: false,
    lastOnFootpath: false,
    inStation: false,
    lastLogicX: 0,
    lastLogicZ: -G,
    blockingVal: null,
    blockingAxis: null,
    blockingDir: null,
    blockingOrthoMin: null,
    blockingOrthoMax: null,
    pendingSealVal: null,
    pendingSealAxis: null,
    pendingSealDir: null,
    pendingSealOrthoMin: null,
    pendingSealOrthoMax: null,
  });

  const refs = useRef({ roadBlocks, spawnRoadSegment, onBlockChange, onHeadingChange, isPaused });
  refs.current = { roadBlocks, spawnRoadSegment, onBlockChange, onHeadingChange, isPaused };

  useEffect(() => {
    const mount = mountRef.current!;
    const renderer = createRenderer(mount);
    rendererRef.current = renderer;
    const scene = createScene();
    sceneRef.current = scene;
    const camera = createCamera(mount);
    cameraRef.current = camera;
    sunLightRef.current = createLighting(scene);
    const car = buildCarMesh();
    scene.add(car);
    carMeshRef.current = car;

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const s = stateRef.current;
      if (k === "w" || e.key === "ArrowUp") s.keys.w = true;
      if (k === "s" || e.key === "ArrowDown") s.keys.s = true;
      if (k === "a" || e.key === "ArrowLeft") s.keys.a = true;
      if (k === "d" || e.key === "ArrowRight") s.keys.d = true;
    };
    const up = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const s = stateRef.current;
      if (k === "w" || e.key === "ArrowUp") s.keys.w = false;
      if (k === "s" || e.key === "ArrowDown") s.keys.s = false;
      if (k === "a" || e.key === "ArrowLeft") s.keys.a = false;
      if (k === "d" || e.key === "ArrowRight") s.keys.d = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const map = meshMapRef.current;
    for (const [key, mesh] of map.entries()) {
      if (!roadBlocks[key]) {
        scene.remove(mesh);
        map.delete(key);
      }
    }
    for (const [key, data] of Object.entries(roadBlocks)) {
      if (map.has(key)) continue;
      const [bx, bz] = key.split(",").map(Number);
      let mesh: THREE.Object3D;
      if (data.type === "side") {
        if (data.isBody) continue;
        const isStation = data.color === "#050505";
        const span = data.span || 1;
        const spanDir = data.spanDir || "w";
        const roadSides = data.roadSides || ["w"];
        let cx = bx,
          cz = bz;
        if (span > 1) {
          const shift = ((span - 1) * G) / 2;
          const { dx, dy: dz } = DIR_MAP[spanDir];
          cx += (dx / G) * shift;
          cz += (dz / G) * shift;
        }
        mesh = buildBuildingMesh(data.color || "#3B82F6", isStation, span, spanDir, roadSides, 0);
        mesh.position.set(cx, 0, cz);
      } else {
        mesh = buildRoadTile(data.type);
        mesh.rotation.y = dirToRotation(data.dir);
        mesh.position.set(bx, 0, bz);
      }
      mesh.visible = true;
      scene.add(mesh);
      map.set(key, mesh);
    }
  }, [roadBlocks]);

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current;
      const r = refs.current;

      if (r.isPaused) {
        s.speed = 0;
        s.keys.w = s.keys.a = s.keys.d = false;
      }

      const bxCur = Math.round(s.x / G) * G;
      const bzCur = Math.round(s.z / G) * G;
      const currentBlock = r.roadBlocks[`${bxCur},${bzCur}`];

      s.onFootpath = isOnFootpath(s.x, s.z, r.roadBlocks);
      s.inStation = currentBlock?.color === "#050505";
      const isSafeZone = s.inStation || (bxCur === 0 && bzCur === 0);
      const currentMinSpeed = isSafeZone ? 0 : MIN_SPEED;

      const turnRate = (s.keys.a ? -1 : 0) + (s.keys.d ? 1 : 0);
      const speedProp = s.speed / MAX_SPEED;
      const steeringEfficiency = Math.min(s.speed / (G * 0.12), 1.0) * (1.0 - speedProp * 0.35);
      let targetTurnVel = turnRate * TURN_SPEED_DEG * steeringEfficiency;
      if (!canTurn(s.angle, s.angle + targetTurnVel * dt)) targetTurnVel = 0;

      s.turnVel += (targetTurnVel - s.turnVel) * 0.18;
      s.angle += s.turnVel * dt;

      const prevSpeed = s.speed;
      if (s.keys.w) s.speed = Math.min(s.speed + ACCELERATION * (1.0 - speedProp * 0.75) * dt, MAX_SPEED);
      else if (s.keys.s) s.speed = Math.max(s.speed - BRAKE_DECEL * dt, 0);
      else s.speed = Math.max(s.speed - FRICTION * dt, currentMinSpeed);

      if (s.speed < currentMinSpeed) s.speed = currentMinSpeed;
      s.speed = Math.max(s.speed - Math.abs(s.turnVel) * 0.006 * speedProp * dt, currentMinSpeed);

      if (isSafeZone && !s.keys.w && s.speed > 0) s.speed = Math.max(0, s.speed - BRAKE_DECEL * dt * 6.0);

      const accel = (s.speed - prevSpeed) / dt;
      const targetPitch = Math.max(-0.15, Math.min(0.15, -(accel / G) * 0.15));
      const centripetal = s.turnVel * 0.08 * (s.speed / MAX_SPEED);
      s.driftVel += (centripetal - s.driftVel) * 0.08;
      s.driftVel *= 0.96;

      const targetRoll = Math.max(-0.15, Math.min(0.15, -(s.driftVel * 0.4 + s.turnVel * 0.01) * speedProp * 1.5));
      s.pitchVel += ((targetPitch - s.tiltX) * SUSP_STIFFNESS - s.pitchVel * SUSP_DAMPING) * dt;
      s.tiltX += s.pitchVel * dt;
      s.rollVel += ((targetRoll - s.tiltZ) * SUSP_STIFFNESS - s.rollVel * SUSP_DAMPING) * dt;
      s.tiltZ += s.rollVel * dt;

      s.wheelRot += (s.speed * dt) / WHEEL_R;
      const targetY =
        (s.onFootpath ? FOOTPATH_H : 0) +
        Math.abs(Math.sin(s.tiltZ)) * WHEEL_OFFSET_X +
        Math.abs(Math.sin(s.tiltX)) * (CAR_L / 2) * 0.5;
      s.y += (targetY - s.y) * 0.15;

      if (s.speed > 0 || Math.abs(s.driftVel) > 0.1) {
        const rad = (s.angle * Math.PI) / 180;
        const vx = (Math.cos(rad) * s.speed + Math.cos(rad + Math.PI / 2) * s.driftVel) * dt;
        const vz = (Math.sin(rad) * s.speed + Math.sin(rad + Math.PI / 2) * s.driftVel) * dt;
        if (!isColliding(s.x + vx, s.z + vz, r.roadBlocks, s)) {
          s.x += vx;
          s.z += vz;
        } else {
          if (!isColliding(s.x + vx, s.z, r.roadBlocks, s)) s.x += vx;
          else if (!isColliding(s.x, s.z + vz, r.roadBlocks, s)) s.z += vz;
          s.speed *= 0.3;
        }
      }

      window.dispatchEvent(new CustomEvent("car-move", { detail: { x: s.x, z: s.z } }));
      if (carMeshRef.current) {
        const car = carMeshRef.current;
        car.position.set(s.x, s.y, s.z);
        car.rotation.y = -(s.angle * Math.PI) / 180;
        const inner = car.children[0];
        if (inner) {
          inner.rotation.x = s.tiltX;
          inner.rotation.z = s.tiltZ;
          const steering = (s.turnVel / TURN_SPEED_DEG) * 0.45;
          [0, 1].forEach((i) => {
            const w = inner.getObjectByName(`wheel_${i}`);
            if (w) w.rotation.z = steering;
          });
          [0, 1, 2, 3].forEach((i) => {
            const w = inner.getObjectByName(`wheel_${i}`);
            if (w) w.rotation.x = s.wheelRot;
          });
        }
      }

      const blockX = Math.round(s.x / G) * G;
      const blockZ = Math.round(s.z / G) * G;
      const heading = toCardinal(s.angle);
      const currentData = r.roadBlocks[`${blockX},${blockZ}`];
      let lx = blockX;
      let lz = blockZ;

      if (currentData?.type === "side" && currentData.roadSides) {
        const typePriority: Record<string, number> = {
          star: 4,
          plus: 3,
          arrow: 2,
          straight: 1,
        };
        let bestPriority = -1;
        for (const roadDir of currentData.roadSides) {
          const { dx: rdx, dy: rdy } = DIR_MAP[roadDir];
          const tx = blockX + rdx;
          const tz = blockZ + rdy;
          const tData = r.roadBlocks[`${tx},${tz}`];
          if (tData) {
            const p = typePriority[tData.type] || 0;
            if (p > bestPriority) {
              bestPriority = p;
              lx = tx;
              lz = tz;
            }
          }
        }
        if (s.speed <= 0.1 && currentData?.type === "side") {
          s.x = lx;
          s.z = lz;
          window.dispatchEvent(new CustomEvent("car-move", { detail: { x: s.x, z: s.z } }));
        }
      }

      if (lx !== s.lastLogicX || lz !== s.lastLogicZ || heading !== s.lastHeading) {
        if (lx !== s.lastLogicX || lz !== s.lastLogicZ) {
          const dx = lx - s.lastLogicX,
            dz = lz - s.lastLogicZ;
          if (dx !== 0) {
            s.pendingSealAxis = "x";
            s.pendingSealVal = (lx + s.lastLogicX) / 2;
            s.pendingSealDir = dx > 0 ? -1 : 1;
            s.pendingSealOrthoMin = lz - 1.5 * G;
            s.pendingSealOrthoMax = lz + 1.5 * G;
          } else {
            s.pendingSealAxis = "z";
            s.pendingSealVal = (lz + s.lastLogicZ) / 2;
            s.pendingSealDir = dz > 0 ? -1 : 1;
            s.pendingSealOrthoMin = lx - 1.5 * G;
            s.pendingSealOrthoMax = lx + 1.5 * G;
          }
          s.lastLogicX = lx;
          s.lastLogicZ = lz;
          r.onBlockChange(lx, lz);
          const block = r.roadBlocks[`${lx},${lz}`];
          if (block?.type === "arrow" && block.dir) {
            const trackDir = block.dir;
            const { dx: adx, dy: ady } = DIR_MAP[trackDir];
            let hasJunction = false;
            for (let i = 1; i <= 15; i++) {
              const b = r.roadBlocks[`${lx + adx * i},${lz + ady * i}`];
              if (b?.type === "plus" || b?.type === "star") {
                hasJunction = true;
                break;
              }
            }
            if (!hasJunction) r.spawnRoadSegment(lx, lz, trackDir);
          }
        }
        if (heading !== s.lastHeading) {
          s.lastHeading = heading;
          r.onHeadingChange(heading);
        }
      }

      if (s.pendingSealAxis) {
        const val = s.pendingSealAxis === "x" ? s.x : s.z;
        const hSize = (s.pendingSealAxis === "x" ? 9 : 14) * 0.45;
        const edge = val + (s.pendingSealDir === 1 ? hSize : -hSize);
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

      const camera = cameraRef.current!;
      camera.fov = 50 + (s.speed / MAX_SPEED) * 18;
      camera.updateProjectionMatrix();
      const camRad = (s.angle * Math.PI) / 180;
      camTargetRef.current.set(s.x - Math.cos(camRad) * CAM_BACK, CAM_HEIGHT, s.z - Math.sin(camRad) * CAM_BACK);
      camPosRef.current.lerp(camTargetRef.current, CAM_LERP);
      camera.position.copy(camPosRef.current);
      camera.lookAt(s.x, 3, s.z);

      if (sunLightRef.current) {
        sunLightRef.current.position.set(s.x + G * 6, G * 10, s.z + G * 8);
        sunLightRef.current.target.position.set(s.x, 0, s.z);
      }
      rendererRef.current!.render(sceneRef.current!, camera);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" style={{ touchAction: "none" }} />;
}
