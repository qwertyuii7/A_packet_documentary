import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function UnderseaScene({ visible, progress }) {
  const groupRef = useRef();
  const bubblesRef = useRef();
  const cablesRef = useRef([]);

  // Bubble particles
  const bubbleData = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
      sizes[i] = 0.01 + Math.random() * 0.03;
    }
    return { positions, sizes, count };
  }, []);

  // Cable paths
  const cables = useMemo(() => {
    return [
      { y: -1, z: -3, color: '#0066cc' },
      { y: 0, z: -4, color: '#00d4ff' },
      { y: 1, z: -3.5, color: '#4f7df5' },
    ].map((cable) => {
      const points = [];
      for (let x = -8; x <= 8; x += 0.2) {
        points.push(new THREE.Vector3(
          x,
          cable.y + Math.sin(x * 0.3) * 0.5 + Math.sin(x * 0.7) * 0.2,
          cable.z + Math.cos(x * 0.2) * 0.3
        ));
      }
      return { ...cable, curve: new THREE.CatmullRomCurve3(points) };
    });
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Diving effect - camera descends with scroll
    groupRef.current.position.y = 2 - progress * 4;
    groupRef.current.rotation.x = progress * 0.1;

    // Animate bubbles
    if (bubblesRef.current) {
      const posArray = bubblesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < bubbleData.count; i++) {
        const i3 = i * 3;
        posArray[i3 + 1] += 0.005 + Math.sin(t + i) * 0.002; // Rise
        posArray[i3] += Math.sin(t * 0.5 + i * 0.5) * 0.002; // Wobble
        
        if (posArray[i3 + 1] > 8) {
          posArray[i3 + 1] = -8;
          posArray[i3] = (Math.random() - 0.5) * 20;
        }
      }
      bubblesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Deep ocean fog background */}
      <fog attach="fog" args={['#020815', 3, 20]} />
      
      {/* Undersea cables */}
      {cables.map((cable, i) => (
        <group key={i}>
          <mesh>
            <tubeGeometry args={[cable.curve, 128, 0.06, 8, false]} />
            <meshBasicMaterial
              color={cable.color}
              transparent
              opacity={0.6}
            />
          </mesh>
          {/* Cable glow */}
          <mesh>
            <tubeGeometry args={[cable.curve, 128, 0.15, 8, false]} />
            <meshBasicMaterial
              color={cable.color}
              transparent
              opacity={0.08}
            />
          </mesh>
        </group>
      ))}

      {/* Light shafts from above */}
      {[-3, 0, 3, 5].map((x, i) => (
        <mesh key={i} position={[x, 5, -5]} rotation={[0, 0, (i - 1) * 0.1]}>
          <planeGeometry args={[1.5, 15]} />
          <meshBasicMaterial
            color="#1a4a8a"
            transparent
            opacity={0.04}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Bubbles */}
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={bubbleData.positions}
            count={bubbleData.count}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color="#88ccff"
          transparent
          opacity={0.4}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Ocean floor particles (sand/sediment) */}
      <points position={[0, -5, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array(
              Array.from({ length: 500 * 3 }, (_, i) => {
                const idx = i % 3;
                if (idx === 0) return (Math.random() - 0.5) * 25;
                if (idx === 1) return Math.random() * 0.5;
                return (Math.random() - 0.5) * 15;
              })
            )}
            count={500}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.008}
          color="#334466"
          transparent
          opacity={0.3}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Ambient deep ocean lighting */}
      <ambientLight intensity={0.05} color="#0a1a3a" />
      <pointLight position={[0, 8, 0]} intensity={0.3} color="#1a4a8a" distance={20} />
      <pointLight position={[0, -3, -3]} intensity={0.2} color="#003366" distance={15} />
    </group>
  );
}
