"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { Accent } from "./ExperienceControls";

type Props = {
  accent: Accent;
  wireframe: boolean;
  resetSignal: number;
  rotationSignal: number;
  rotationDirection: -1 | 1;
  reducedMotion: boolean;
};

const accentHex: Record<Accent, string> = {
  indigo: "#818cf8",
  emerald: "#34d399",
  amber: "#f59e0b",
};

function OrbitCamera({
  resetSignal,
  rotationSignal,
  rotationDirection,
}: {
  resetSignal: number;
  rotationSignal: number;
  rotationDirection: -1 | 1;
}) {
  const { camera, gl } = useThree();
  const spherical = useRef(new THREE.Spherical(9.2, Math.PI / 3.25, 0.72));
  const dragging = useRef(false);
  const previous = useRef({ x: 0, y: 0 });

  const reset = () => {
    spherical.current.set(9.2, Math.PI / 3.25, 0.72);
  };

  useEffect(() => {
    reset();
    const offset = new THREE.Vector3().setFromSpherical(spherical.current);
    camera.position.copy(offset);
    camera.lookAt(0, 0.9, 0);
    camera.updateProjectionMatrix();
  }, [resetSignal, camera]);

  useEffect(() => {
    spherical.current.theta += rotationDirection * 0.35;
    const offset = new THREE.Vector3().setFromSpherical(spherical.current);
    camera.position.copy(offset);
    camera.lookAt(0, 0.9, 0);
    camera.updateProjectionMatrix();
  }, [rotationSignal, rotationDirection, camera]);

  useEffect(() => {
    const element = gl.domElement;

    const updateCamera = () => {
      const offset = new THREE.Vector3().setFromSpherical(spherical.current);
      camera.position.copy(offset);
      camera.lookAt(0, 0.9, 0);
      camera.updateProjectionMatrix();
    };

    const onDown = (event: PointerEvent) => {
      dragging.current = true;
      previous.current = { x: event.clientX, y: event.clientY };
      element.setPointerCapture?.(event.pointerId);
      element.style.cursor = "grabbing";
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging.current) return;
      const dx = event.clientX - previous.current.x;
      const dy = event.clientY - previous.current.y;
      previous.current = { x: event.clientX, y: event.clientY };
      spherical.current.theta -= dx * 0.008;
      spherical.current.phi = THREE.MathUtils.clamp(
        spherical.current.phi + dy * 0.006,
        0.55,
        1.35,
      );
      updateCamera();
    };
    const onUp = (event: PointerEvent) => {
      dragging.current = false;
      element.releasePointerCapture?.(event.pointerId);
      element.style.cursor = "grab";
    };

    element.style.touchAction = "none";
    element.style.cursor = "grab";
    element.addEventListener("pointerdown", onDown);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerup", onUp);
    element.addEventListener("pointercancel", onUp);
    updateCamera();

    return () => {
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerup", onUp);
      element.removeEventListener("pointercancel", onUp);
    };
  }, [camera, gl]);

  return null;
}

function FloatingObjects({
  accent,
  wireframe,
  reducedMotion,
}: {
  accent: string;
  wireframe: boolean;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <group ref={group}>
      <mesh position={[-3.4, 3.2, -0.4]} castShadow>
        <icosahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color={accent}
          roughness={0.35}
          metalness={0.15}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[3.2, 2.7, -0.8]} rotation={[0.5, 0.2, 0]} castShadow>
        <torusGeometry args={[0.42, 0.12, 10, 24]} />
        <meshStandardMaterial
          color="#a5b4fc"
          roughness={0.38}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[2.8, 4.1, 0.4]} castShadow>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.25}
          metalness={0.2}
          wireframe={wireframe}
        />
      </mesh>
      <mesh position={[-2.7, 4.35, 0.7]} castShadow>
        <sphereGeometry args={[0.24, 16, 12]} />
        <meshStandardMaterial
          color="#64748b"
          roughness={0.4}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
}

export function DeveloperWorkspace({
  accent,
  wireframe,
  resetSignal,
  rotationSignal,
  rotationDirection,
  reducedMotion,
}: Props) {
  const accentColor = accentHex[accent];

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [6.5, 4.2, 6.5], fov: 38, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
      className="touch-none"
      aria-label="Interactive 3D model of a developer workspace with a monitor, keyboard and floating geometry"
      role="img"
      onCreated={({ gl }) => {
        gl.setClearColor("#020617");
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <OrbitCamera
        resetSignal={resetSignal}
        rotationSignal={rotationSignal}
        rotationDirection={rotationDirection}
      />
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 10, 18]} />
      <ambientLight intensity={0.65} />
      <hemisphereLight args={["#dbeafe", "#0f172a", 1.1]} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4, 3, 4]} color={accentColor} intensity={18} distance={9} />

      <mesh position={[0, -0.12, 0]} receiveShadow>
        <cylinderGeometry args={[4.6, 4.9, 0.24, 32]} />
        <meshStandardMaterial
          color="#111827"
          roughness={0.55}
          metalness={0.25}
          wireframe={wireframe}
        />
      </mesh>

      <mesh position={[0, 0.3, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.4, 0.22, 3.2]} />
        <meshStandardMaterial
          color="#1e293b"
          roughness={0.48}
          metalness={0.12}
          wireframe={wireframe}
        />
      </mesh>
      {[-2.45, 2.45].map((x) => (
        <mesh key={x} position={[x, -0.65, 0]} castShadow>
          <boxGeometry args={[0.38, 1.8, 2.2]} />
          <meshStandardMaterial
            color="#334155"
            roughness={0.5}
            metalness={0.1}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      <group position={[0, 1.0, -0.25]}>
        <mesh position={[0, 1.2, 0]} castShadow>
          <boxGeometry args={[3.8, 2.25, 0.18]} />
          <meshStandardMaterial
            color="#0f172a"
            roughness={0.3}
            metalness={0.35}
            wireframe={wireframe}
          />
        </mesh>
        <mesh position={[0, 1.2, 0.105]}>
          <planeGeometry args={[3.42, 1.82]} />
          <meshStandardMaterial
            color="#111827"
            emissive={accentColor}
            emissiveIntensity={0.28}
            roughness={0.25}
            wireframe={wireframe}
          />
        </mesh>
        <mesh position={[-0.65, 1.45, 0.115]}>
          <boxGeometry args={[1.55, 0.12, 0.02]} />
          <meshBasicMaterial color={accentColor} />
        </mesh>
        {[-0.85, -0.55, -0.25, 0.05].map((x, index) => (
          <mesh key={x} position={[x, 0.92, 0.115]}>
            <boxGeometry args={[0.18, 0.45 + index * 0.12, 0.02]} />
            <meshBasicMaterial color={index % 2 === 0 ? accentColor : "#64748b"} />
          </mesh>
        ))}
        <mesh position={[0.88, 1.02, 0.115]}>
          <circleGeometry args={[0.42, 20]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, -0.04, 0.1]} castShadow>
          <boxGeometry args={[0.6, 0.12, 0.8]} />
          <meshStandardMaterial
            color="#334155"
            roughness={0.4}
            wireframe={wireframe}
          />
        </mesh>
      </group>

      <group position={[0, 0.55, 0.95]}>
        {[-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].map((x) =>
          [-0.42, -0.14, 0.14].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0, z]} castShadow>
              <boxGeometry args={[0.38, 0.08, 0.19]} />
              <meshStandardMaterial
                color="#94a3b8"
                roughness={0.5}
                wireframe={wireframe}
              />
            </mesh>
          )),
        )}
      </group>

      <mesh position={[2.2, 0.65, 0.7]} castShadow>
        <cylinderGeometry args={[0.28, 0.34, 0.75, 16]} />
        <meshStandardMaterial
          color={accentColor}
          roughness={0.35}
          wireframe={wireframe}
        />
      </mesh>

      <FloatingObjects
        accent={accentColor}
        wireframe={wireframe}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
