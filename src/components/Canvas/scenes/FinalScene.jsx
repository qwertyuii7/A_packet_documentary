import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FinalScene({ visible, progress }) {
  const groupRef = useRef();
  const convergenceRef = useRef();

  // Particles that converge to center
  const particleData = useMemo(() => {
    const count = 500;
    const initialPositions = new Float32Array(count * 3);
    const targetPositions = new Float32Array(count * 3);
    const currentPositions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Start spread out
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 8;
      const height = (Math.random() - 0.5) * 10;
      
      initialPositions[i3] = Math.cos(angle) * radius;
      initialPositions[i3 + 1] = height;
      initialPositions[i3 + 2] = Math.sin(angle) * radius - 3;
      
      // Target: converge to center
      targetPositions[i3] = (Math.random() - 0.5) * 0.3;
      targetPositions[i3 + 1] = (Math.random() - 0.5) * 0.3;
      targetPositions[i3 + 2] = (Math.random() - 0.5) * 0.3 - 3;
      
      // Copy initial to current
      currentPositions[i3] = initialPositions[i3];
      currentPositions[i3 + 1] = initialPositions[i3 + 1];
      currentPositions[i3 + 2] = initialPositions[i3 + 2];
    }
    
    return { initialPositions, targetPositions, currentPositions, count };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Converge particles based on progress
    if (convergenceRef.current) {
      const posArray = convergenceRef.current.geometry.attributes.position.array;
      
      for (let i = 0; i < particleData.count; i++) {
        const i3 = i * 3;
        const convergence = Math.min(1, progress * 1.5);
        
        posArray[i3] = THREE.MathUtils.lerp(
          particleData.initialPositions[i3],
          particleData.targetPositions[i3],
          convergence
        );
        posArray[i3 + 1] = THREE.MathUtils.lerp(
          particleData.initialPositions[i3 + 1],
          particleData.targetPositions[i3 + 1],
          convergence
        );
        posArray[i3 + 2] = THREE.MathUtils.lerp(
          particleData.initialPositions[i3 + 2],
          particleData.targetPositions[i3 + 2],
          convergence
        );
      }
      
      convergenceRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const glowIntensity = Math.min(1, progress * 2);

  return (
    <group ref={groupRef}>
      {/* Converging particles */}
      <points ref={convergenceRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particleData.currentPositions}
            count={particleData.count}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#f0f0f5"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Central convergence point */}
      <mesh position={[0, 0, -3]}>
        <sphereGeometry args={[0.1 + glowIntensity * 0.3, 32, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={glowIntensity * 0.8}
        />
      </mesh>

      {/* Bloom glow */}
      <mesh position={[0, 0, -3]}>
        <sphereGeometry args={[0.5 + glowIntensity * 1, 32, 32]} />
        <meshBasicMaterial
          color="#4f7df5"
          transparent
          opacity={glowIntensity * 0.15}
        />
      </mesh>

      <pointLight
        position={[0, 0, -3]}
        color="#ffffff"
        intensity={glowIntensity * 5}
        distance={10}
      />
    </group>
  );
}
