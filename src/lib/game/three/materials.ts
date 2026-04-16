import * as THREE from "three";
export const MAT_ROAD = new THREE.MeshStandardMaterial({
  color: 0x666666,
  roughness: 0.9,
  metalness: 0.0,
});
export const MAT_ROAD_STAR = new THREE.MeshStandardMaterial({
  color: 0x666666,
  roughness: 0.9,
  metalness: 0.0,
});
export const MAT_ROAD_PLUS = new THREE.MeshStandardMaterial({
  color: 0x666666,
  roughness: 0.9,
  metalness: 0.0,
});
export const MAT_STRIP = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.9,
  metalness: 0.1,
});
export const MAT_FOOTPATH = new THREE.MeshStandardMaterial({
  color: 0xeaeaea,
  roughness: 0.95,
});
export const MAT_CAR_BODY = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.3,
  metalness: 0.3,
});
export const MAT_CAR_ROOF = new THREE.MeshStandardMaterial({
  color: 0xf7f7f7,
  roughness: 0.4,
  metalness: 0.2,
});
export const MAT_WHEEL = new THREE.MeshStandardMaterial({
  color: 0x222222,
  roughness: 0.9,
});
export const MAT_GLASS = new THREE.MeshStandardMaterial({
  color: 0xaaaaaa,
  transparent: true,
  opacity: 0.35,
  roughness: 0.1,
  metalness: 0.8,
});
export const MAT_HEADLIGHT = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  emissive: 0xffffff,
  emissiveIntensity: 0.8,
  roughness: 0.2,
});
export const MAT_TAILLIGHT = new THREE.MeshStandardMaterial({
  color: 0x777777,
  emissive: 0x333333,
  emissiveIntensity: 0.6,
  roughness: 0.3,
});
export const MAT_TRIM = new THREE.MeshStandardMaterial({
  color: 0xdcdcdc,
  roughness: 0.6,
  metalness: 0.4,
});
export const MAT_STATION = new THREE.MeshStandardMaterial({
  color: 0x333333,
  roughness: 0.7,
});
export const MAT_DOOR_FRAME = new THREE.MeshStandardMaterial({
  color: 0x111111,
  roughness: 0.9,
  metalness: 0.1,
});
export const MAT_DOOR_GLASS = new THREE.MeshStandardMaterial({
  color: 0xcccccc,
  roughness: 0.8,
  metalness: 0.1,
});
const buildingMatCache = new Map<string, THREE.MeshStandardMaterial>();

const bannerMats: THREE.MeshStandardMaterial[] = [];

export function getBannerMat(): THREE.MeshStandardMaterial {
  if (typeof window === "undefined") return MAT_ROAD;
  if (bannerMats.length === 0) {
    const loader = new THREE.TextureLoader();
    for (let i = 1; i <= 5; i++) {
      const tex = loader.load(`/ads/${i}.png`);
      tex.colorSpace = THREE.SRGBColorSpace;
      bannerMats.push(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.6,
          metalness: 0.2,
        }),
      );
    }
  }
  const randomIdx = Math.floor(Math.random() * bannerMats.length);
  return bannerMats[randomIdx];
}

export function getBuildingMat(color: string): THREE.MeshStandardMaterial {
  if (!buildingMatCache.has(color)) {
    buildingMatCache.set(
      color,
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        roughness: 0.8,
        metalness: 0.1,
      }),
    );
  }
  return buildingMatCache.get(color)!;
}
