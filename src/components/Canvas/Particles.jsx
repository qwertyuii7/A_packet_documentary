import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Particles({ 
  count = 500, 
  size = 0.015, 
  color = '#4f7df5',
  secondaryColor = '#00d4ff',
  spread = 15,
  speed = 0.2,
  opacity = 0.6,
}) {
  const meshRef = useRef();
  const timeRef = useRef(0);

  const { positions, colors, sizes, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const velocities = new Float32Array(count * 3);
    
    const c1 = new THREE.Color(color);
    const c2 = new THREE.Color(secondaryColor);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * spread;
      positions[i3 + 1] = (Math.random() - 0.5) * spread;
      positions[i3 + 2] = (Math.random() - 0.5) * spread;
      
      velocities[i3] = (Math.random() - 0.5) * speed * 0.5;
      velocities[i3 + 1] = (Math.random() - 0.5) * speed * 0.5;
      velocities[i3 + 2] = (Math.random() - 0.5) * speed * 0.5;
      
      const t = Math.random();
      const mixedColor = c1.clone().lerp(c2, t);
      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
      
      sizes[i] = size * (0.5 + Math.random());
    }
    
    return { positions, colors, sizes, velocities };
  }, [count, size, color, secondaryColor, spread, speed]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    timeRef.current += delta;
    
    const posArray = meshRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posArray[i3] += velocities[i3] * delta;
      posArray[i3 + 1] += velocities[i3 + 1] * delta;
      posArray[i3 + 2] += velocities[i3 + 2] * delta;
      
      // Gentle floating motion
      posArray[i3 + 1] += Math.sin(timeRef.current * 0.5 + i * 0.1) * delta * 0.1;
      
      // Wrap around bounds
      const halfSpread = spread / 2;
      for (let j = 0; j < 3; j++) {
        if (posArray[i3 + j] > halfSpread) posArray[i3 + j] = -halfSpread;
        if (posArray[i3 + j] < -halfSpread) posArray[i3 + j] = halfSpread;
      }
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={sizes}
          count={count}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
