import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ─── Foot geometry ────────────────────────────────────────────────────────────

const WIRE_COLOR = "#06B6D4";
const FILL_COLOR = "#4F46E5";

const FootBody = () => {
  const toes: { pos: [number, number, number]; r: number }[] = [
    { pos: [-0.54, 0.12, 1.36], r: 0.17 },
    { pos: [-0.27, 0.16, 1.43], r: 0.155 },
    { pos: [0.02,  0.16, 1.45], r: 0.15 },
    { pos: [0.30,  0.12, 1.37], r: 0.135 },
    { pos: [0.52,  0.08, 1.24], r: 0.115 },
  ];

  return (
    <>
      {/* Main foot body */}
      <mesh scale={[1.05, 0.3, 2.1]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
      </mesh>
      <mesh scale={[1.05, 0.3, 2.1]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.45} />
      </mesh>

      {/* Heel supplement */}
      <mesh position={[0, 0, -1.06]} scale={[0.82, 0.38, 0.82]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
      </mesh>
      <mesh position={[0, 0, -1.06]} scale={[0.82, 0.38, 0.82]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.4} />
      </mesh>

      {/* Ball of foot (wider at front) */}
      <mesh position={[0, 0.02, 0.88]} scale={[1.1, 0.34, 0.72]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
      </mesh>
      <mesh position={[0, 0.02, 0.88]} scale={[1.1, 0.34, 0.72]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.4} />
      </mesh>

      {/* Toes */}
      {toes.map((toe, i) => (
        <group key={i}>
          <mesh position={toe.pos}>
            <sphereGeometry args={[toe.r, 10, 8]} />
            <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
          </mesh>
          <mesh position={toe.pos}>
            <sphereGeometry args={[toe.r, 10, 8]} />
            <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.45} />
          </mesh>
        </group>
      ))}
    </>
  );
};

// ─── Scan plane that animates via useFrame ────────────────────────────────────

const SCAN_START_Y = -0.4;
const SCAN_END_Y = 0.62;
const PASS_DURATION = 2; // seconds per sweep

interface ScanPlaneProps {
  onMeasurement?: (zone: "heel" | "arch" | "toe") => void;
  onScanComplete?: () => void;
}

const ScanPlane = ({ onMeasurement, onScanComplete }: ScanPlaneProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const heelCalled = useRef(false);
  const archCalled = useRef(false);
  const toeCalled = useRef(false);
  const completeCalled = useRef(false);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const totalPasses = 2;

    if (t >= PASS_DURATION * totalPasses) {
      if (!completeCalled.current) {
        completeCalled.current = true;
        onScanComplete?.();
      }
      return;
    }

    const passT = t % PASS_DURATION;
    const progress = passT / PASS_DURATION;
    const y = SCAN_START_Y + (SCAN_END_Y - SCAN_START_Y) * progress;

    if (meshRef.current) meshRef.current.position.y = y;
    if (glowRef.current) glowRef.current.position.y = y;

    // Measurements fire during first pass only
    if (t < PASS_DURATION) {
      if (!heelCalled.current && y >= -0.18) {
        heelCalled.current = true;
        onMeasurement?.("heel");
      }
      if (!archCalled.current && y >= 0.1) {
        archCalled.current = true;
        onMeasurement?.("arch");
      }
      if (!toeCalled.current && y >= 0.48) {
        toeCalled.current = true;
        onMeasurement?.("toe");
      }
    }
  });

  return (
    <>
      {/* Wide semi-transparent plane */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 3.5]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Bright thin laser line */}
      <mesh ref={glowRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 0.04]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.95} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
};

// ─── Rotating foot group ──────────────────────────────────────────────────────

interface RotatingFootProps {
  scanning: boolean;
  onMeasurement?: (zone: "heel" | "arch" | "toe") => void;
  onScanComplete?: () => void;
}

const RotatingFoot = ({ scanning, onMeasurement, onScanComplete }: RotatingFootProps) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Full rotation every 3 seconds
      groupRef.current.rotation.y += delta * ((Math.PI * 2) / 3);
    }
  });

  return (
    <group ref={groupRef}>
      <FootBody />
      {scanning && (
        <ScanPlane onMeasurement={onMeasurement} onScanComplete={onScanComplete} />
      )}
    </group>
  );
};

// ─── Public component ─────────────────────────────────────────────────────────

interface FootScanViewerProps {
  mode: "scanning" | "results";
  onMeasurement?: (zone: "heel" | "arch" | "toe") => void;
  onScanComplete?: () => void;
  style?: React.CSSProperties;
}

const FootScanViewer = ({ mode, onMeasurement, onScanComplete, style }: FootScanViewerProps) => (
  <Canvas
    gl={{ alpha: true, antialias: true }}
    camera={{ position: [0, 1.2, 3.9], fov: 50 }}
    style={{ background: "transparent", width: "100%", height: "100%", ...style }}
    onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
  >
    <ambientLight intensity={0.4} />
    <pointLight position={[2, 4, 2]} intensity={1.2} color="#4F46E5" />
    <pointLight position={[-2, -1, 2]} intensity={0.6} color="#06B6D4" />
    <RotatingFoot
      scanning={mode === "scanning"}
      onMeasurement={onMeasurement}
      onScanComplete={onScanComplete}
    />
  </Canvas>
);

export default FootScanViewer;
