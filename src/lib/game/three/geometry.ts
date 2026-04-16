import * as THREE from "three";
export function box(w: number, h: number, d: number) {
  return new THREE.BoxGeometry(w, h, d);
}
export function createRoundedRectShape(
  w: number,
  d: number,
  radius: number,
  corners: { tr: boolean; br: boolean; bl: boolean; tl: boolean },
) {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  if (corners.tr) {
    shape.moveTo(hw, hd - radius);
    shape.quadraticCurveTo(hw, hd, hw - radius, hd);
  } else {
    shape.moveTo(hw, hd);
  }
  if (corners.tl) {
    shape.lineTo(-hw + radius, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - radius);
  } else {
    shape.lineTo(-hw, hd);
  }
  if (corners.bl) {
    shape.lineTo(-hw, -hd + radius);
    shape.quadraticCurveTo(-hw, -hd, -hw + radius, -hd);
  } else {
    shape.lineTo(-hw, -hd);
  }
  if (corners.br) {
    shape.lineTo(hw - radius, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + radius);
  } else {
    shape.lineTo(hw, -hd);
  }
  if (corners.tr) {
    shape.lineTo(hw, hd - radius);
  } else {
    shape.lineTo(hw, hd);
  }
  return shape;
}
