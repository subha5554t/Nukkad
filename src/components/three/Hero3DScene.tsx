"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { HeadphonesModel } from "@/components/three/models";

function HeroRig() {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((state, delta) => {
    const rig = group.current;
    if (!rig) return;
    const dt = Math.min(delta, 0.05);
    const idleSway = Math.sin(state.clock.elapsedTime * 0.45) * 0.1;
    const targetY = 0.12 + pointer.current.x * 0.45 + idleSway;
    const targetX = 0.06 - pointer.current.y * 0.2;
    rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, targetY, 4.2, dt);
    rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, targetX, 4.2, dt);
    rig.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.06;
  });

  return (
    <group ref={group}>
      <HeadphonesModel scale={0.98} />

      {/* Orbiting rings and accent sparks */}
      <mesh rotation={[0.18, 0.3, 0.28]}>
        <torusGeometry args={[1.66, 0.013, 10, 128]} />
        <meshBasicMaterial color="#7BA8FF" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[1.05, 0.2, -0.35]}>
        <torusGeometry args={[1.9, 0.009, 10, 128]} />
        <meshBasicMaterial color="#FFB067" transparent opacity={0.38} />
      </mesh>
      <mesh position={[1.36, 1.08, 0.35]}>
        <sphereGeometry args={[0.06, 20, 20]} />
        <meshStandardMaterial
          color="#FF7A00"
          emissive="#FF7A00"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-1.48, 0.72, -0.2]}>
        <sphereGeometry args={[0.042, 18, 18]} />
        <meshStandardMaterial
          color="#8CB8FF"
          emissive="#5B90FF"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-1.15, -1.05, 0.6]}>
        <sphereGeometry args={[0.032, 18, 18]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.08, 5.4], fov: 38 }}
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent", pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.55} />
          <directionalLight position={[4, 5, 6]} intensity={2.4} color="#FFFFFF" />
          <directionalLight position={[-4, -1, 3]} intensity={1.2} color="#6B9BFF" />
          <spotLight
            position={[0.5, 5, 3]}
            angle={0.55}
            penumbra={1}
            intensity={3}
            color="#FFE6C8"
          />
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={5}
              color="#ffffff"
              position={[4, 3, 4]}
              scale={[5, 5, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={4}
              color="#7FA7FF"
              position={[-5, 1, 2]}
              scale={[4, 4, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={3}
              color="#FFB067"
              position={[1, -4, -2]}
              scale={3}
              target={[0, 0, 0]}
            />
          </Environment>
          <HeroRig />
          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.42}
            scale={7}
            blur={2.8}
            far={3.6}
            color="#020617"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
