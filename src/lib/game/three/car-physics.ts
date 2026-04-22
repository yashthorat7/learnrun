import * as THREE from "three";
import type { Direction, WorldGrid, CarState } from "@/lib/game/types";
import {
  GRID_SIZE as G,
  MAX_SPEED,
  MIN_SPEED,
  ACCELERATION,
  BRAKE_DECEL,
  FRICTION,
  TURN_SPEED_DEG,
  SUSP_STIFFNESS,
  SUSP_DAMPING,
  WHEEL_R,
  WHEEL_OFFSET_X,
  CAR_L,
  FOOTPATH_H,
  DIR_MAP,
  CAM_BACK,
  CAM_HEIGHT,
  CAM_LERP,
} from "@/lib/game/constants";
import { isOnFootpath, isColliding, toCardinal, canTurn } from "@/lib/game/three/physics";

export function updateCarPhysics(s: CarState, dt: number, roadBlocks: WorldGrid, isPaused: boolean) {
  if (isPaused) {
    s.speed = 0;
    s.keys.w = s.keys.a = s.keys.d = false;
  }

  const bxCur = Math.round(s.x / G) * G;
  const bzCur = Math.round(s.z / G) * G;
  const currentBlock = roadBlocks[`${bxCur},${bzCur}`];

  s.onFootpath = isOnFootpath(s.x, s.z, roadBlocks);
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
    if (!isColliding(s.x + vx, s.z + vz, roadBlocks, s)) {
      s.x += vx;
      s.z += vz;
    } else {
      if (!isColliding(s.x + vx, s.z, roadBlocks, s)) s.x += vx;
      else if (!isColliding(s.x, s.z + vz, roadBlocks, s)) s.z += vz;
      s.speed *= 0.3;
    }
  }

  if (s.onFootpath && s.speed < 5) {
    s.stuckTime = (s.stuckTime || 0) + dt;
    if (s.stuckTime > 1.5) {
      let nearestDist = Infinity;
      let nearestRoad = null;
      const bx = Math.round(s.x / G) * G;
      const bz = Math.round(s.z / G) * G;
      for (let dx = -2; dx <= 2; dx++) {
        for (let dz = -2; dz <= 2; dz++) {
          const cx = bx + dx * G,
            cz = bz + dz * G;
          const data = roadBlocks[`${cx},${cz}`];
          if (data && data.type !== "side") {
            const dist = (cx - s.x) ** 2 + (cz - s.z) ** 2;
            if (dist < nearestDist) {
              nearestDist = dist;
              nearestRoad = { x: cx, z: cz };
            }
          }
        }
      }
      if (nearestRoad) {
        s.x = nearestRoad.x;
        s.z = nearestRoad.z;
        const rData = roadBlocks[`${nearestRoad.x},${nearestRoad.z}`];
        if (rData && rData.dir) {
          if (rData.dir === "w") s.angle = 270;
          else if (rData.dir === "d") s.angle = 0;
          else if (rData.dir === "s") s.angle = 90;
          else if (rData.dir === "a") s.angle = 180;
        }
        s.speed = 0;
        s.turnVel = 0;
      }
      s.stuckTime = 0;
    }
  } else {
    s.stuckTime = 0;
  }
}

export function updateCamera(
  s: CarState,
  camera: THREE.PerspectiveCamera,
  camTarget: THREE.Vector3,
  camPos: THREE.Vector3,
) {
  camera.fov = 50 + (s.speed / MAX_SPEED) * 18;
  camera.updateProjectionMatrix();
  const rad = (s.angle * Math.PI) / 180;
  camTarget.set(s.x - Math.cos(rad) * CAM_BACK, CAM_HEIGHT, s.z - Math.sin(rad) * CAM_BACK);
  camPos.lerp(camTarget, CAM_LERP);
  camera.position.copy(camPos);
  camera.lookAt(s.x, 3, s.z);
}
