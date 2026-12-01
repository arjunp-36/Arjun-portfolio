import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ParticleSphere({ count = 200 }) {
  const pointsRef = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + Math.random() * 0.6;
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial size={0.04} color="#C4B5FD" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function MouseResponsiveRing({ mouseNorm }) {
  const groupRef = useRef();

  useFrame(() => {
    if (!groupRef.current || !mouseNorm?.current) return;
    groupRef.current.rotation.y += (mouseNorm.current.x * 0.5 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (-mouseNorm.current.y * 0.3 - groupRef.current.rotation.x) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusGeometry args={[1.8, 0.03, 16, 100]} />
        <meshStandardMaterial color="#8B5CF6" roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.025, 16, 100]} />
        <meshStandardMaterial color="#22D3EE" roughness={0.1} metalness={0.9} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[2.1, 0.02, 16, 100]} />
        <meshStandardMaterial color="#EC4899" roughness={0.1} metalness={0.9} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export default function InteractiveShapes({ mouseNorm }) {
  return (
    <group>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={1.5} color="#8B5CF6" />
      <pointLight position={[-3, -3, 3]} intensity={1} color="#22D3EE" />
      <ParticleSphere count={200} />
      <MouseResponsiveRing mouseNorm={mouseNorm} />
    </group>
  );
}
