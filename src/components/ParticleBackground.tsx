
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Stars() {
  const ref = useRef<THREE.Points>(null);

  const particles = useRef(
    new Float32Array(
      Array.from({ length: 4500 }, () => [
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 18,
      ]).flat()
    )
  );

  useFrame((state, delta) => {
    if (!ref.current) return;

    ref.current.rotation.x += delta * 0.025;
    ref.current.rotation.y += delta * 0.035;

    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
  });

  return (
    <Points
      ref={ref}
      positions={particles.current}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        color="#9b7cff"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}

export default function ParticleBackground() {
  return (
    <div className="particle-background">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 65 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Stars />
      </Canvas>
    </div>
  );
}
