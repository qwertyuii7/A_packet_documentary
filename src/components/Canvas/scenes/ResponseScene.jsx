import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ResponseScene({ visible, progress }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const nodesRef = useRef([]);

  // Neural network-inspired nodes
  const neuralNodes = useMemo(() => {
    const layers = [
      { count: 5, x: -2, color: '#4f7df5' },
      { count: 7, x: -0.7, color: '#7b5ea7' },
      { count: 7, x: 0.7, color: '#e84393' },
      { count: 5, x: 2, color: '#00d4ff' },
    ];
    
    const nodes = [];
    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        const y = (i - (layer.count - 1) / 2) * 0.6;
        nodes.push({
          position: [layer.x, y, -2 + Math.random() * 0.5],
          color: layer.color,
          size: 0.05 + Math.random() * 0.03,
        });
      }
    });
    return nodes;
  }, []);

  // Connections between layers
  const connections = useMemo(() => {
    const lines = [];
    const layerOffsets = [0, 5, 12, 19];
    
    for (let l = 0; l < layerOffsets.length - 1; l++) {
      const start = layerOffsets[l];
      const end = layerOffsets[l + 1];
      const nextEnd = l + 2 < layerOffsets.length ? layerOffsets[l + 2] : neuralNodes.length;
      
      for (let i = start; i < end; i++) {
        for (let j = end; j < nextEnd; j++) {
          if (Math.random() > 0.4) {
            const p1 = new THREE.Vector3(...neuralNodes[i].position);
            const p2 = new THREE.Vector3(...neuralNodes[j].position);
            lines.push(new THREE.BufferGeometry().setFromPoints([p1, p2]));
          }
        }
      }
    }
    return lines;
  }, [neuralNodes]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Pulsing core
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.1);
      coreRef.current.rotation.y = t * 0.5;
      coreRef.current.rotation.z = t * 0.3;
    }

    groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Central energy core */}
      <group ref={coreRef} position={[0, 0, -2]}>
        <mesh>
          <icosahedronGeometry args={[0.3, 1]} />
          <meshBasicMaterial
            color="#e84393"
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshBasicMaterial
            color="#7b5ea7"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial
            color="#ff6b35"
            transparent
            opacity={0.6}
          />
        </mesh>
        <pointLight color="#e84393" intensity={2} distance={5} />
      </group>

      {/* Neural nodes */}
      {neuralNodes.map((node, i) => (
        <mesh key={i} position={node.position}>
          <sphereGeometry args={[node.size, 8, 8]} />
          <meshBasicMaterial
            color={node.color}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Connections */}
      {connections.map((geo, i) => (
        <line key={i} geometry={geo}>
          <lineBasicMaterial
            color="#7b5ea7"
            transparent
            opacity={0.15}
          />
        </line>
      ))}

      {/* Floating data fragments */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array(
              Array.from({ length: 200 * 3 }, () => (Math.random() - 0.5) * 8)
            )}
            count={200}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.015}
          color="#e84393"
          transparent
          opacity={0.4}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
