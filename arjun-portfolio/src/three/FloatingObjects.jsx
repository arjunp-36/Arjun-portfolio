import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

const COLORS = ['#8B5CF6', '#3B82F6', '#22D3EE', '#EC4899', '#FF6B6B', '#34D399', '#FACC15', '#FF9F43'];

function FloatMesh({ position, geoType, color, speed, amplitude, rotSpeed }) {
  const meshRef = useRef();
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.position.y = position[1] + Math.sin(t * speed + phase) * amplitude;
    meshRef.current.rotation.x += 0.004 * rotSpeed;
    meshRef.current.rotation.y += 0.006 * rotSpeed;
    meshRef.current.rotation.z += 0.002 * rotSpeed;
  });

  const geo = useMemo(() => {
    switch (geoType) {
      case 0: return <icosahedronGeometry args={[0.35, 0]} />;
      case 1: return <octahedronGeometry args={[0.35, 0]} />;
      case 2: return <tetrahedronGeometry args={[0.38, 0]} />;
      case 3: return <boxGeometry args={[0.45, 0.45, 0.45]} />;
      default: return <torusGeometry args={[0.25, 0.1, 8, 20]} />;
    }
  }, [geoType]);

  return (
    <mesh ref={meshRef} position={position}>
      {geo}
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.6}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

export default function FloatingObjects({ count = 8, spread = 4 }) {
  const objects = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * spread * 2,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * 2,
      ],
      color: COLORS[i % COLORS.length],
      geoType: i % 5,
      speed: 0.5 + Math.random() * 0.8,
      amplitude: 0.2 + Math.random() * 0.3,
      rotSpeed: 0.3 + Math.random() * 0.7,
    })),
  [count, spread]);

  return (
    <group>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#8B5CF6" />
      <pointLight position={[-5, -3, -3]} intensity={0.8} color="#22D3EE" />
      <pointLight position={[0, -5, 2]} intensity={0.5} color="#EC4899" />
      {objects.map((obj) => (
        <FloatMesh key={obj.id} {...obj} />
      ))}
    </group>
  );
}
