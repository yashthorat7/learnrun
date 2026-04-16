import * as THREE from "three";
import { box } from "@/lib/game/three/geometry";
import {
  MAT_CAR_BODY,
  MAT_CAR_ROOF,
  MAT_GLASS,
  MAT_WHEEL,
  MAT_HEADLIGHT,
  MAT_TAILLIGHT,
  MAT_TRIM,
} from "@/lib/game/three/materials";
import {
  CAR_W,
  CAR_L,
  CAR_H,
  CAR_ROOF_W,
  CAR_ROOF_L,
  CAR_ROOF_H,
  WHEEL_R,
  WHEEL_W,
  WHEEL_OFFSET_X,
  WHEEL_OFFSET_Z_FRONT,
  WHEEL_OFFSET_Z_REAR,
} from "@/lib/game/constants";
export function buildCarMesh(): THREE.Group {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  inner.rotation.y = Math.PI / 2;
  g.add(inner);
  const bodyGeo = box(CAR_W, CAR_H, CAR_L);
  const body = new THREE.Mesh(bodyGeo, MAT_CAR_BODY);
  body.position.y = WHEEL_R + CAR_H / 2 + 0.4;
  body.castShadow = true;
  body.receiveShadow = true;
  inner.add(body);
  const roofGeo = box(CAR_ROOF_W, CAR_ROOF_H, CAR_ROOF_L);
  const roof = new THREE.Mesh(roofGeo, MAT_CAR_ROOF);
  roof.position.set(0, WHEEL_R + CAR_H + CAR_ROOF_H / 2 + 0.1, -1);
  roof.castShadow = true;
  inner.add(roof);
  const wsGeo = box(CAR_ROOF_W - 0.4, CAR_ROOF_H - 0.6, 0.4);
  const ws = new THREE.Mesh(wsGeo, MAT_GLASS);
  ws.position.set(0, WHEEL_R + CAR_H + CAR_ROOF_H / 2 - 0.3, -CAR_ROOF_L / 2 - 0.5);
  ws.castShadow = true;
  inner.add(ws);
  const rwGeo = box(CAR_ROOF_W - 0.4, CAR_ROOF_H - 0.8, 0.4);
  const rw = new THREE.Mesh(rwGeo, MAT_GLASS);
  rw.position.set(0, WHEEL_R + CAR_H + CAR_ROOF_H / 2 - 0.5, CAR_ROOF_L / 2 + 0.3);
  rw.castShadow = true;
  inner.add(rw);
  for (const sx of [-1, 1]) {
    const swGeo = box(0.4, CAR_ROOF_H - 0.8, CAR_ROOF_L - 1);
    const sw = new THREE.Mesh(swGeo, MAT_GLASS);
    sw.position.set(sx * (CAR_ROOF_W / 2 + 0.3), WHEEL_R + CAR_H + CAR_ROOF_H / 2 - 0.3, -0.5);
    sw.castShadow = true;
    inner.add(sw);
  }
  const wGeo = new THREE.CylinderGeometry(WHEEL_R, WHEEL_R, WHEEL_W, 12);
  wGeo.rotateZ(Math.PI / 2);
  const wheelPositions: [number, number, number][] = [
    [-WHEEL_OFFSET_X, WHEEL_R, -WHEEL_OFFSET_Z_FRONT],
    [WHEEL_OFFSET_X, WHEEL_R, -WHEEL_OFFSET_Z_FRONT],
    [-WHEEL_OFFSET_X, WHEEL_R, WHEEL_OFFSET_Z_REAR],
    [WHEEL_OFFSET_X, WHEEL_R, WHEEL_OFFSET_Z_REAR],
  ];
  wheelPositions.forEach(([wx, wy, wz], i) => {
    const w = new THREE.Mesh(wGeo, MAT_WHEEL);
    w.position.set(wx, wy, wz);
    w.name = `wheel_${i}`;
    w.castShadow = true;
    inner.add(w);
  });
  const bumperGeo = box(CAR_W + 0.4, 0.8, 0.6);
  const bumper = new THREE.Mesh(bumperGeo, MAT_TRIM);
  bumper.position.set(0, WHEEL_R + 0.4, -CAR_L / 2 - 0.5);
  bumper.castShadow = true;
  inner.add(bumper);
  const rearBumperGeo = box(CAR_W + 0.4, 0.8, 0.6);
  const rearBumper = new THREE.Mesh(rearBumperGeo, MAT_TRIM);
  rearBumper.position.set(0, WHEEL_R + 0.4 + 0.1, CAR_L / 2 + 0.5);
  rearBumper.castShadow = true;
  inner.add(rearBumper);
  const hlGeo = box(1.8, 1.2, 0.5);
  for (const sx of [-CAR_W / 2 + 1.5, CAR_W / 2 - 1.5]) {
    const hl = new THREE.Mesh(hlGeo, MAT_HEADLIGHT);
    hl.position.set(sx, WHEEL_R + 1.5, -CAR_L / 2 - 0.8);
    hl.castShadow = true;
    inner.add(hl);
  }
  const tlGeo = box(1.6, 1.0, 0.5);
  for (const sx of [-CAR_W / 2 + 1.5, CAR_W / 2 - 1.5]) {
    const tl = new THREE.Mesh(tlGeo, MAT_TAILLIGHT);
    tl.position.set(sx, WHEEL_R + 1.2, CAR_L / 2 + 0.8);
    tl.castShadow = true;
    inner.add(tl);
  }
  const hoodGeo = box(CAR_W - 2, 0.3, 3);
  const hood = new THREE.Mesh(hoodGeo, MAT_TRIM);
  hood.position.set(0, WHEEL_R + CAR_H + 0.2, -CAR_L / 2 + 2);
  hood.castShadow = true;
  inner.add(hood);
  return g;
}
