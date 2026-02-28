import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ─── Foot geometry ────────────────────────────────────────────────────────────

const WIRE_COLOR = "#8A7BFF";
const FILL_COLOR = "#5B6EE1";

const FootBody = () => {
  const footGeometry = useMemo(() => {
    // Draw a clear footprint silhouette (top view), then extrude it for thickness.
    const shape = new THREE.Shape();
    shape.moveTo(-0.4, -1.05);
    shape.quadraticCurveTo(-0.7, -0.85, -0.72, -0.45);
    shape.bezierCurveTo(-0.82, -0.05, -0.86, 0.42, -0.62, 0.9);
    shape.bezierCurveTo(-0.35, 1.22, 0.0, 1.36, 0.38, 1.32);
    shape.bezierCurveTo(0.7, 1.28, 0.86, 1.06, 0.88, 0.82);
    shape.bezierCurveTo(0.9, 0.48, 0.79, 0.14, 0.62, -0.18);
    shape.bezierCurveTo(0.46, -0.47, 0.4, -0.74, 0.5, -0.95);
    shape.quadraticCurveTo(0.24, -1.14, -0.02, -1.14);
    shape.quadraticCurveTo(-0.24, -1.12, -0.4, -1.05);

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      steps: 1,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.04,
      bevelThickness: 0.05,
      curveSegments: 24,
    });

    geometry.center();
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, 0.03, 0);
    return geometry;
  }, []);

  const toes: { pos: [number, number, number]; r: number; scale: [number, number, number] }[] = [
    // Big toe to pinky, with slight asymmetry to avoid a robotic look.
    { pos: [0.34, 0.1, 1.06], r: 0.13, scale: [1.2, 0.75, 1.1] },
    { pos: [0.12, 0.1, 1.16], r: 0.11, scale: [1.1, 0.72, 1.0] },
    { pos: [-0.1, 0.1, 1.2], r: 0.1, scale: [1.0, 0.7, 0.95] },
    { pos: [-0.3, 0.09, 1.14], r: 0.09, scale: [0.95, 0.68, 0.9] },
    { pos: [-0.46, 0.08, 1.02], r: 0.08, scale: [0.9, 0.65, 0.86] },
  ];

  return (
    <>
      {/* Main foot body */}
      <mesh geometry={footGeometry}>
        <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
      </mesh>
      <mesh geometry={footGeometry}>
        <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.45} />
      </mesh>

      {/* Heel dome for roundness */}
      <mesh position={[0.02, 0.05, -0.84]} scale={[0.6, 0.38, 0.5]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
      </mesh>
      <mesh position={[0.02, 0.05, -0.84]} scale={[0.6, 0.38, 0.5]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.4} />
      </mesh>

      {/* Ball of foot */}
      <mesh position={[0.03, 0.05, 0.7]} scale={[0.95, 0.28, 0.58]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
      </mesh>
      <mesh position={[0.03, 0.05, 0.7]} scale={[0.95, 0.28, 0.58]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshBasicMaterial color={WIRE_COLOR} wireframe transparent opacity={0.4} />
      </mesh>

      {/* Toes */}
      {toes.map((toe, i) => (
        <group key={i}>
          <mesh position={toe.pos} scale={toe.scale}>
            <sphereGeometry args={[toe.r, 10, 8]} />
            <meshBasicMaterial color={FILL_COLOR} transparent opacity={0.1} />
          </mesh>
          <mesh position={toe.pos} scale={toe.scale}>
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
        <meshBasicMaterial color="#8A7BFF" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
      {/* Bright thin laser line */}
      <mesh ref={glowRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 0.04]} />
        <meshBasicMaterial color="#8A7BFF" transparent opacity={0.95} side={THREE.DoubleSide} />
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
    camera={{ position: [0.1, 1.3, 3.5], fov: 46 }}
    style={{ background: "transparent", width: "100%", height: "100%", ...style }}
    onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
  >
    <ambientLight intensity={0.4} />
    <pointLight position={[2, 4, 2]} intensity={1.2} color="#5B6EE1" />
    <pointLight position={[-2, -1, 2]} intensity={0.6} color="#8A7BFF" />
    <RotatingFoot
      scanning={mode === "scanning"}
      onMeasurement={onMeasurement}
      onScanComplete={onScanComplete}
    />
  </Canvas>
);

export default FootScanViewer;
