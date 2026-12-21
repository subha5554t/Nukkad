"use client";

import { RoundedBox } from "@react-three/drei";
import type { Model3DType } from "@/types/commerce";

export function HeadphonesModel({
  shellColor = "#162652",
  accentColor = "#3B74FF",
  scale = 1,
}: {
  shellColor?: string;
  accentColor?: string;
  scale?: number;
}) {
  return (
    <group scale={scale} rotation={[0.04, -0.32, 0.02]}>
      {/* Headband arc */}
      <mesh position={[0, 0.18, 0]}>
        <torusGeometry args={[1.12, 0.115, 24, 72, Math.PI]} />
        <meshStandardMaterial color={shellColor} metalness={0.55} roughness={0.28} />
      </mesh>
      {/* Inner cushioned headband pad */}
      <mesh position={[0, 0.18, 0.024]} rotation={[0, 0, Math.PI * 0.09]}>
        <torusGeometry args={[0.985, 0.072, 20, 64, Math.PI * 0.82]} />
        <meshStandardMaterial color="#0B1220" metalness={0.05} roughness={0.82} />
      </mesh>

      {/* Yokes connecting the band to the ear cups */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.13, 0.08, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.5, 18]} />
            <meshStandardMaterial color="#1D2D5C" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[side * 1.13, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.085, 0.085, 0.16, 20]} />
            <meshStandardMaterial color="#2B3F78" metalness={0.75} roughness={0.22} />
          </mesh>

          {/* Ear cup outer shell */}
          <mesh position={[side * 1.19, -0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.54, 0.56, 0.3, 56]} />
            <meshStandardMaterial color={shellColor} metalness={0.5} roughness={0.26} />
          </mesh>
          {/* Outer accent ring */}
          <mesh position={[side * 1.355, -0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.385, 0.04, 18, 64]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.85}
              metalness={0.4}
              roughness={0.25}
            />
          </mesh>
          {/* Outer cap plate */}
          <mesh position={[side * 1.35, -0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.32, 0.32, 0.045, 48]} />
            <meshStandardMaterial color="#0E1A3F" metalness={0.6} roughness={0.3} />
          </mesh>
          {/* Soft cushion against the ear */}
          <mesh position={[side * 1.005, -0.5, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.37, 0.115, 22, 56]} />
            <meshStandardMaterial color="#0B1220" metalness={0.02} roughness={0.88} />
          </mesh>
          <mesh position={[side * 1.015, -0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.035, 40]} />
            <meshStandardMaterial color="#141D36" metalness={0.1} roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Small LED status dot */}
      <mesh position={[0.52, -0.52, 0.552]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#FF7A00"
          emissive="#FF7A00"
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function PhoneModel() {
  return (
    <group rotation={[0.06, -0.42, 0.05]} scale={0.95}>
      <RoundedBox args={[1.04, 2.08, 0.15]} radius={0.14} smoothness={6}>
        <meshStandardMaterial color="#14265B" metalness={0.72} roughness={0.24} />
      </RoundedBox>
      <RoundedBox args={[0.95, 1.98, 0.035]} radius={0.11} smoothness={5} position={[0, 0, 0.085]}>
        <meshStandardMaterial
          color="#081A4C"
          emissive="#2457F5"
          emissiveIntensity={0.38}
          metalness={0.3}
          roughness={0.16}
        />
      </RoundedBox>
      <mesh position={[-0.14, 0.35, 0.108]}>
        <circleGeometry args={[0.38, 48]} />
        <meshBasicMaterial color="#4F86FF" transparent opacity={0.8} />
      </mesh>
      <mesh position={[0.2, -0.15, 0.108]}>
        <circleGeometry args={[0.3, 48]} />
        <meshBasicMaterial color="#FF7A00" transparent opacity={0.85} />
      </mesh>
      <mesh position={[0.05, -0.8, 0.108]}>
        <planeGeometry args={[0.52, 0.075]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 0.88, 0.11]}>
        <circleGeometry args={[0.04, 20]} />
        <meshBasicMaterial color="#0B1220" />
      </mesh>
    </group>
  );
}

function LaptopModel() {
  return (
    <group rotation={[0.08, -0.38, 0]} position={[0, 0.1, 0]} scale={0.92}>
      <group position={[0, 0.55, -0.62]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[2.45, 1.55, 0.1]} radius={0.07} smoothness={4}>
          <meshStandardMaterial color="#C9D2E6" metalness={0.82} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[2.25, 1.35, 0.025]} radius={0.045} smoothness={4} position={[0, 0, 0.065]}>
          <meshStandardMaterial
            color="#0B1B4D"
            emissive="#2457F5"
            emissiveIntensity={0.45}
            metalness={0.25}
            roughness={0.18}
          />
        </RoundedBox>
        <mesh position={[-0.45, 0.18, 0.085]}>
          <circleGeometry args={[0.34, 40]} />
          <meshBasicMaterial color="#5F90FF" transparent opacity={0.75} />
        </mesh>
        <mesh position={[0.38, -0.12, 0.085]}>
          <planeGeometry args={[0.95, 0.14]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.55} />
        </mesh>
        <mesh position={[0.38, -0.38, 0.085]}>
          <planeGeometry args={[0.68, 0.1]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.35} />
        </mesh>
      </group>
      <RoundedBox args={[2.55, 0.14, 1.65]} radius={0.07} smoothness={4} position={[0, -0.55, 0]}>
        <meshStandardMaterial color="#D7DEEE" metalness={0.8} roughness={0.24} />
      </RoundedBox>
      <mesh position={[0, -0.47, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.15, 1.05]} />
        <meshStandardMaterial color="#1A2648" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.465, 0.62]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.85, 0.42]} />
        <meshStandardMaterial color="#2C3B66" roughness={0.4} />
      </mesh>
    </group>
  );
}

function WatchModel() {
  return (
    <group rotation={[0.08, -0.18, 0.02]} scale={0.92}>
      <RoundedBox args={[0.72, 1.35, 0.13]} radius={0.09} smoothness={4} position={[0, 1.02, 0]}>
        <meshStandardMaterial color="#3A2A25" roughness={0.68} metalness={0.08} />
      </RoundedBox>
      <RoundedBox args={[0.72, 1.35, 0.13]} radius={0.09} smoothness={4} position={[0, -1.02, 0]}>
        <meshStandardMaterial color="#3A2A25" roughness={0.68} metalness={0.08} />
      </RoundedBox>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.24, 64]} />
        <meshStandardMaterial color="#D9E2F2" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0, 0.126]}>
        <circleGeometry args={[0.58, 64]} />
        <meshStandardMaterial color="#0A1430" metalness={0.3} roughness={0.16} />
      </mesh>
      <mesh position={[0, 0, 0.13]} rotation={[0, 0, 0.45]}>
        <boxGeometry args={[0.36, 0.022, 0.008]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0, 0, 0.131]} rotation={[0, 0, -1.05]}>
        <boxGeometry args={[0.24, 0.024, 0.008]} />
        <meshBasicMaterial color="#FF7A00" />
      </mesh>
      <mesh position={[0, 0, 0.14]}>
        <circleGeometry args={[0.045, 24]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.69, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.065, 0.065, 0.14, 20]} />
        <meshStandardMaterial color="#CBD5E6" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function BottleModel() {
  return (
    <group rotation={[0.04, -0.25, 0.02]} scale={0.95}>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.46, 0.48, 1.75, 56]} />
        <meshStandardMaterial color="#E4ECF9" metalness={0.86} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <cylinderGeometry args={[0.31, 0.38, 0.34, 48]} />
        <meshStandardMaterial color="#2457F5" metalness={0.5} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.03, 0]}>
        <cylinderGeometry args={[0.22, 0.27, 0.16, 44]} />
        <meshStandardMaterial color="#0B1B4D" metalness={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.482, 0.482, 0.5, 56, 1, true]} />
        <meshStandardMaterial color="#0B1B4D" metalness={0.3} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.74, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.035, 18, 60]} />
        <meshStandardMaterial color="#C7D4EE" metalness={0.9} roughness={0.18} />
      </mesh>
    </group>
  );
}

function MugModel() {
  return (
    <group rotation={[0.03, -0.3, 0]} scale={0.95}>
      <mesh position={[0.86, 0, 0]}>
        <torusGeometry args={[0.37, 0.1, 22, 56, Math.PI * 1.35]} />
        <meshStandardMaterial color="#F4F7FE" metalness={0.08} roughness={0.35} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.62, 0.56, 1.08, 64]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.08} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.54, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.045, 18, 64]} />
        <meshStandardMaterial color="#F1F5FD" metalness={0.1} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.525, 56]} />
        <meshStandardMaterial color="#3B2416" roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.625, 0.625, 0.36, 64, 1, true]} />
        <meshStandardMaterial color="#2457F5" roughness={0.4} metalness={0.1} />
      </mesh>
    </group>
  );
}

function BoxModel() {
  return (
    <group rotation={[0.08, -0.52, 0]} position={[0, -0.1, 0]} scale={0.95}>
      <RoundedBox args={[1.85, 1.85, 1.85]} radius={0.14} smoothness={5}>
        <meshStandardMaterial color="#EDF2FF" metalness={0.12} roughness={0.55} />
      </RoundedBox>
      <RoundedBox args={[0.34, 1.88, 1.88]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#2457F5" metalness={0.25} roughness={0.38} />
      </RoundedBox>
      <RoundedBox args={[1.88, 0.2, 1.88]} radius={0.04} smoothness={4} position={[0, 0.45, 0]}>
        <meshStandardMaterial color="#FF7A00" metalness={0.15} roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0.931, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 48]} />
        <meshStandardMaterial color="#0B1B4D" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function ProductModel({ type }: { type: Model3DType }) {
  switch (type) {
    case "headphones":
      return <HeadphonesModel />;
    case "phone":
      return <PhoneModel />;
    case "laptop":
      return <LaptopModel />;
    case "watch":
      return <WatchModel />;
    case "bottle":
      return <BottleModel />;
    case "mug":
      return <MugModel />;
    case "box":
    default:
      return <BoxModel />;
  }
}
