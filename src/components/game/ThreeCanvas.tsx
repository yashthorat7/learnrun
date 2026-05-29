"use client";
import { useRef } from "react";
import * as THREE from "three";
import { GRID_SIZE as G } from "@/lib/game/constants";
import { Direction, WorldGrid, CarState } from "@/lib/game/types";
import { useKeyboard } from "./hooks/use-keyboard";
import { useThreeSetup } from "./hooks/use-three-setup";
import { useSceneSync } from "./hooks/use-scene-sync";
import { useGameLoop } from "./hooks/use-game-loop";

interface Props {
  roadBlocks: WorldGrid;
  onBlockChange: (bx: number, by: number) => void;
  onHeadingChange: (h: Direction) => void;
  spawnRoadSegment: (x: number, y: number, dir: Direction) => void;
  isPaused: boolean;
}

export function ThreeCanvas({ roadBlocks, onBlockChange, onHeadingChange, spawnRoadSegment, isPaused }: Props) {
  const mountRef = useRef<HTMLDivElement>(null),
    { rendererRef, sceneRef, cameraRef, sunLightRef, carMeshRef, initialized } = useThreeSetup(mountRef);
  const keys = useKeyboard(isPaused),
    meshMapRef = useRef(new Map<string, THREE.Object3D>()),
    camTargetRef = useRef(new THREE.Vector3()),
    camPosRef = useRef(new THREE.Vector3());

  const threeRef = useRef({
    renderer: null as THREE.WebGLRenderer | null,
    scene: null as THREE.Scene | null,
    camera: null as THREE.PerspectiveCamera | null,
    sun: null as THREE.DirectionalLight | null,
    car: null as THREE.Object3D | null,
  });
  threeRef.current = {
    renderer: rendererRef.current,
    scene: sceneRef.current,
    camera: cameraRef.current,
    sun: sunLightRef.current,
    car: carMeshRef.current,
  };

  const targetsRef = useRef({
    camTarget: camTargetRef.current,
    camPos: camPosRef.current,
  });
  const stateRef = useRef<CarState>({
    x: 0,
    z: -G,
    angle: 270,
    speed: 0,
    keys,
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

  useSceneSync(sceneRef.current, roadBlocks, meshMapRef);
  useGameLoop(stateRef, refs, threeRef, targetsRef);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" style={{ touchAction: "none" }} />;
}
