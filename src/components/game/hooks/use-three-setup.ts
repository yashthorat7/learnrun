import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { createRenderer, createScene, createCamera, createLighting } from "@/lib/game/three/scene";
import { buildCarMesh } from "@/lib/game/three/car";

export function useThreeSetup(mountRef: React.RefObject<HTMLDivElement | null>) {
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const carMeshRef = useRef<THREE.Group | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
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
    setInitialized(true);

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
  }, [mountRef]);

  return { rendererRef, sceneRef, cameraRef, sunLightRef, carMeshRef, initialized };
}
