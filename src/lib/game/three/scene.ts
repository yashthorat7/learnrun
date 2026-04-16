import * as THREE from "three";
import { GRID_SIZE as G, CAM_HEIGHT, CAM_BACK } from "@/lib/game/constants";
export function createRenderer(mount: HTMLElement) {
  const W = mount.clientWidth;
  const H = mount.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0xffffff);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  mount.appendChild(renderer.domElement);
  return renderer;
}
export function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);
  scene.fog = new THREE.FogExp2(0xffffff, 0.0045);
  return scene;
}
export function createCamera(mount: HTMLElement) {
  const W = mount.clientWidth;
  const H = mount.clientHeight;
  const camera = new THREE.PerspectiveCamera(50, W / H, 0.5, G * 35);
  camera.position.set(0, CAM_HEIGHT, CAM_BACK);
  camera.lookAt(0, 0, 0);
  return camera;
}
export function createLighting(scene: THREE.Scene): THREE.DirectionalLight {
  const ambient = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff8e7, 1.8);
  sun.position.set(G * 6, G * 10, G * 8);
  sun.castShadow = true;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = G * 20;
  sun.shadow.camera.left = -G * 5;
  sun.shadow.camera.right = G * 5;
  sun.shadow.camera.top = G * 5;
  sun.shadow.camera.bottom = -G * 5;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.bias = -0.0001;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xb3d9ff, 0.5);
  fill.position.set(-G * 5, G * 4, -G * 6);
  scene.add(fill);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8899aa, 0.3);
  scene.add(hemi);
  scene.add(sun.target);
  return sun;
}
