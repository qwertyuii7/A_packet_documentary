import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DeviceScene({ visible, progress }) {
  const groupRef = useRef();
  const particlesRef = useRef();
  const screenGlowRef = useRef();

  // Data particles emanating from device
  const particleData = useMemo(() => {
    const count = 100;
    const positions = new Float32Array(count * 3);
    const velocities = [];
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.3;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0.5 + Math.random() * 0.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: 0.01 + Math.random() * 0.03,
        z: (Math.random() - 0.5) * 0.02,
      });
    }
    return { positions, velocities, count };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Animate laptop
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.1 + progress * 0.3;
    groupRef.current.position.z = -2 + progress * -1;

    // Screen glow pulse
    if (screenGlowRef.current) {
      screenGlowRef.current.material.opacity = 0.3 + Math.sin(t * 2) * 0.1;
    }

    // Animate data particles
    if (particlesRef.current) {
      const posArray = particlesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < particleData.count; i++) {
        const i3 = i * 3;
        posArray[i3] += particleData.velocities[i].x;
        posArray[i3 + 1] += particleData.velocities[i].y;
        posArray[i3 + 2] += particleData.velocities[i].z;

        // Reset when too far
        if (posArray[i3 + 1] > 3) {
          posArray[i3] = (Math.random() - 0.5) * 0.3;
          posArray[i3 + 1] = 0.5;
          posArray[i3 + 2] = (Math.random() - 0.5) * 0.3;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, -2]}>
      {/* Laptop base */}
      <mesh position={[0, 0, 0]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.6]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Laptop screen */}
      <group position={[0, 0.8, -0.75]} rotation={[0.3, 0, 0]}>
        {/* Screen frame */}
        <mesh>
          <boxGeometry args={[2.2, 1.4, 0.05]} />
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        {/* Screen glow */}
        <mesh ref={screenGlowRef} position={[0, 0, 0.03]}>
          <planeGeometry args={[2.0, 1.2]} />
          <meshBasicMaterial
            color="#4f7df5"
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Screen content lines */}
        {[-0.3, -0.1, 0.1, 0.3].map((y, i) => (
          <mesh key={i} position={[-0.3 + i * 0.1, y, 0.04]}>
            <planeGeometry args={[0.8 - i * 0.1, 0.03]} />
            <meshBasicMaterial
              color="#00d4ff"
              transparent
              opacity={0.2 + i * 0.05}
            />
          </mesh>
        ))}
      </group>

      {/* Keyboard glow */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.0, 1.2]} />
        <meshBasicMaterial
          color="#4f7df5"
          transparent
          opacity={0.05}
        />
      </mesh>

      {/* Data emanation particles */}
      <points ref={particlesRef} position={[0, 1, -0.75]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particleData.positions}
            count={particleData.count}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#00d4ff"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Ambient light for device */}
      <pointLight position={[0, 1, 0]} intensity={0.5} color="#4f7df5" distance={5} />
    </group>
  );
}
