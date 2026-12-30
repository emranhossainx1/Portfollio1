"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function CyberGlobeInner() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  // Generate globe points deterministically
  const { positions, colors } = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const radius = 2.2;

    const seeded = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * seeded(i * 3 + 1) - 1);
      const theta = 2 * Math.PI * seeded(i * 3 + 2);
      const r = radius + (seeded(i * 3 + 3) - 0.5) * 0.1;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Gradient: emerald -> cyan
      const t = seeded(i * 3 + 4);
      col[i * 3] = 0.063 * (1 - t) + 0.024 * t;
      col[i * 3 + 1] = 0.725 * (1 - t) + 0.714 * t;
      col[i * 3 + 2] = 0.506 * (1 - t) + 0.831 * t;
    }

    return { positions: pos, colors: col };
  }, []);

  // Orbital ring geometry
  const ringGeometry = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, 2.6, 2.6, 0, Math.PI * 2, false, 0);
    const points = curve.getPoints(100);
    return new THREE.BufferGeometry().setFromPoints(
      points.map((p) => new THREE.Vector3(p.x, 0, p.y))
    );
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;

      // Mouse interaction
      const { x, y } = state.pointer;
      groupRef.current.rotation.x += y * 0.15;
      groupRef.current.rotation.z = x * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Globe points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={positions.length / 3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
            count={colors.length / 3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Wireframe sphere */}
      <mesh>
        <sphereGeometry args={[2.15, 24, 24]} />
        <meshBasicMaterial
          color="#10B981"
          wireframe
          transparent
          opacity={0.06}
        />
      </mesh>

      {/* Orbital rings */}
      {[0, Math.PI / 3, -Math.PI / 3].map((tilt, i) => (
        <group key={i} rotation={[tilt, 0, Math.PI * 0.1 * i]}>
          <mesh>
            <bufferGeometry attach="geometry" {...ringGeometry} />
            <meshBasicMaterial
              color={i === 0 ? "#10B981" : i === 1 ? "#06B6D4" : "#818CF8"}
              wireframe
              transparent
              opacity={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Pulsing packet nodes */}
      {[
        [2.5, 0.5, 0],
        [-1.8, 1.8, 1],
        [0.8, -2.2, -1.2],
        [-2, -0.5, 1.5],
        [1.5, 1.5, -1.8],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? "#10B981" : "#06B6D4"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* Inner core glow */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

export default function CyberGlobe() {
  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[450px]">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 2]}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <CyberGlobeInner />
      </Canvas>
    </div>
  );
}
