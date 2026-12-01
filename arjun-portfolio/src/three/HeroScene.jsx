import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GlassSphere({ position, radius, color }) {
  const ref = useRef();
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + phase) * 0.4;
    ref.current.rotation.y += 0.005;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial
        color={color}
        roughness={0.05}
        metalness={0.3}
        transparent
        opacity={0.4}
      />
    </mesh>
  );
}

function FloatingCrystal({ position, color, scale = 1 }) {
  const ref = useRef();
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 0.9 + phase) * 0.3;
    ref.current.rotation.x += 0.008;
    ref.current.rotation.y += 0.012;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial
        color={color}
        roughness={0.1}
        metalness={0.8}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function Particles({ count = 100 }) {
  const ref = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#3B82F6'),
      new THREE.Color('#22D3EE'),
      new THREE.Color('#EC4899'),
      new THREE.Color('#34D399'),
    ];
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.04;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

export default function HeroScene({ mouseNorm }) {
  const groupRef = useRef();

  useFrame(() => {
    if (!groupRef.current || !mouseNorm?.current) return;
    groupRef.current.rotation.y += (mouseNorm.current.x * 0.3 - groupRef.current.rotation.y) * 0.03;
    groupRef.current.rotation.x += (-mouseNorm.current.y * 0.2 - groupRef.current.rotation.x) * 0.03;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, 2, 2]} intensity={1.5} color="#8B5CF6" />
      <pointLight position={[4, -2, -2]} intensity={1} color="#22D3EE" />
      <pointLight position={[0, -4, 4]} intensity={0.8} color="#EC4899" />

      <GlassSphere position={[2.5, 0.5, -1]} radius={0.8} color="#8B5CF6" />
      <GlassSphere position={[-2.5, -0.5, -2]} radius={0.6} color="#22D3EE" />
      <GlassSphere position={[0, 2, -3]} radius={0.4} color="#EC4899" />

      <FloatingCrystal position={[1.5, -1.5, 0]} color="#FACC15" scale={0.9} />
      <FloatingCrystal position={[-1.8, 1.2, -1]} color="#34D399" scale={0.7} />
      <FloatingCrystal position={[3, 1.5, -2]} color="#FF6B6B" scale={0.6} />
      <FloatingCrystal position={[-3, -1, 0]} color="#C4B5FD" scale={0.8} />

      <Particles count={120} />
    </group>
  );
}
