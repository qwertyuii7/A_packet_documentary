import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ReturnScene({ visible, progress }) {
  const groupRef = useRef();
  const streaksRef = useRef();

  // Speed streaks (starfield warp)
  const streakData = useMemo(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      speeds[i] = 0.05 + Math.random() * 0.15;
    }
    return { positions, speeds, count };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Accelerating speed effect
    if (streaksRef.current) {
      const posArray = streaksRef.current.geometry.attributes.position.array;
      const speedMultiplier = 1 + progress * 3; // Accelerate with scroll
      
      for (let i = 0; i < streakData.count; i++) {
        const i3 = i * 3;
        posArray[i3 + 2] += streakData.speeds[i] * speedMultiplier;
        
        if (posArray[i3 + 2] > 10) {
          posArray[i3 + 2] = -10;
          const angle = Math.random() * Math.PI * 2;
          const radius = 0.5 + Math.random() * 4;
          posArray[i3] = Math.cos(angle) * radius;
          posArray[i3 + 1] = Math.sin(angle) * radius;
        }
      }
      streaksRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Speed streaks */}
      <points ref={streaksRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={streakData.positions}
            count={streakData.count}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#00d4ff"
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Tunnel rings */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[0, 0, -i * 1.5 - 2]} rotation={[0, 0, i * 0.2]}>
          <ringGeometry args={[2 + i * 0.3, 2.1 + i * 0.3, 64]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#4f7df5' : '#00d4ff'}
            transparent
            opacity={0.05 + (12 - i) * 0.01}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Central beam */}
      <mesh position={[0, 0, -5]}>
        <cylinderGeometry args={[0.02, 0.02, 20, 8]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Leading packet glow */}
      <mesh position={[0, 0, 2]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
      <mesh position={[0, 0, 2]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.15}
        />
      </mesh>
      <pointLight position={[0, 0, 2]} color="#00d4ff" intensity={3} distance={5} />

      {/* Ambient particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array(
              Array.from({ length: 100 * 3 }, () => (Math.random() - 0.5) * 10)
            )}
            count={100}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.01}
          color="#4f7df5"
          transparent
          opacity={0.3}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
