"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, type ComponentRef } from "react";
import { ProductModel } from "@/components/three/models";
import type { Model3DType } from "@/types/commerce";

function ViewerRig({
  type,
  accentColor,
  autoRotate,
  resetSignal,
}: {
  type: Model3DType;
  accentColor?: string;
  autoRotate: boolean;
  resetSignal: number;
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useEffect(() => {
    if (resetSignal <= 0) return;
    controlsRef.current?.reset();
  }, [resetSignal]);

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-4, -1, 3]} intensity={1.1} color="#7AA2FF" />
      <spotLight
        position={[0.5, 5, 3]}
        angle={0.55}
        penumbra={1}
        intensity={2.6}
        color="#FFE6C8"
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={4.5}
          color="#ffffff"
          position={[4, 3, 4]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#7FA7FF"
          position={[-5, 1, 2]}
          scale={[4, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.6}
          color={accentColor ?? "#FFB067"}
          position={[1, -4, -2]}
          scale={3}
          target={[0, 0, 0]}
        />
      </Environment>
      <group position={[0, 0.05, 0]}>
        <ProductModel type={type} />
      </group>
      <ContactShadows
        position={[0, -1.62, 0]}
        opacity={0.38}
        scale={7}
        blur={2.8}
        far={3.8}
        color="#020617"
      />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableZoom
        minDistance={3.4}
        maxDistance={8.2}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 1.75}
        autoRotate={autoRotate}
        autoRotateSpeed={1.7}
        rotateSpeed={0.85}
      />
    </>
  );
}

export interface ProductViewer3DSceneProps {
  type: Model3DType;
  accentColor?: string;
  autoRotate?: boolean;
  resetSignal?: number;
}

export default function ProductViewer3DScene({
  type,
  accentColor,
  autoRotate = true,
  resetSignal = 0,
}: ProductViewer3DSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.35, 5.8], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent", touchAction: "none" }}
      aria-label="Interactive 3D product viewer. Drag to rotate and scroll to zoom."
    >
      <Suspense fallback={null}>
        <ViewerRig
          type={type}
          accentColor={accentColor}
          autoRotate={autoRotate}
          resetSignal={resetSignal}
        />
      </Suspense>
    </Canvas>
  );
}
