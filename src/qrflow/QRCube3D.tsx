import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GlassCube() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = t * 0.28;
    group.current.rotation.x = Math.sin(t * 0.4) * 0.18 + 0.35;
    group.current.position.y = Math.sin(t * 0.9) * 0.12;
    if (inner.current) {
      inner.current.rotation.y = -t * 0.4;
      inner.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group ref={group}>
      {/* outer glass shell */}
      <mesh>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshPhysicalMaterial
          color="#007AFF"
          transparent
          opacity={0.12}
          roughness={0.05}
          metalness={0.1}
          transmission={0.9}
          thickness={0.6}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {/* wireframe edges for definition */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.6, 1.6, 1.6)]} />
        <lineBasicMaterial color="#0A84FF" transparent opacity={0.35} />
      </lineSegments>
      {/* inner floating QR-pixel core */}
      <mesh ref={inner} scale={0.55}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7C5CFC" roughness={0.3} metalness={0.4} />
      </mesh>
    </group>
  );
}

/**
 * Subtle, premium floating glass cube rendered with react-three-fiber.
 * Decorative only — sits behind/beside the QR preview card. Purely
 * pointer-events-none so it never interferes with interaction, and
 * skipped entirely for prefers-reduced-motion via the caller.
 */
export function QRCube3D({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [2.4, 1.6, 2.4], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} />
        <pointLight position={[-3, -2, -2]} intensity={0.4} color="#7C5CFC" />
        <Suspense fallback={null}>
          <GlassCube />
        </Suspense>
      </Canvas>
    </div>
  );
}
