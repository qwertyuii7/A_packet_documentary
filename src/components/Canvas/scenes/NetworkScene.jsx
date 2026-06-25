import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NetworkScene({ visible, progress }) {
  const groupRef = useRef();
  const packetRef = useRef();

  // Network nodes
  const nodes = useMemo(() => [
    { pos: [-3, 1, -2], label: 'Router', color: '#4f7df5' },
    { pos: [-1, -0.5, -1], label: 'ISP', color: '#00d4ff' },
    { pos: [1, 0.5, -2], label: 'Backbone', color: '#7b5ea7' },
    { pos: [3, -0.3, -1], label: 'Exchange', color: '#e84393' },
    { pos: [0, 1.5, -3], label: 'CDN', color: '#00e676' },
  ], []);

  // Network edges
  const edges = useMemo(() => {
    const pairs = [[0,1],[1,2],[2,3],[1,4],[2,4],[0,4],[3,4]];
    return pairs.map(([a, b]) => {
      const points = [];
      const start = new THREE.Vector3(...nodes[a].pos);
      const end = new THREE.Vector3(...nodes[b].pos);
      const mid = start.clone().lerp(end, 0.5);
      mid.y += 0.5;
      
      for (let t = 0; t <= 1; t += 0.05) {
        const p = new THREE.Vector3();
        p.lerpVectors(start, end, t);
        p.y += Math.sin(t * Math.PI) * 0.3;
        points.push(p);
      }
      
      return new THREE.BufferGeometry().setFromPoints(points);
    });
  }, [nodes]);

  // Traveling packet positions along path
  const packetPath = useMemo(() => {
    const points = [];
    const sequence = [0, 1, 2, 3];
    for (let i = 0; i < sequence.length - 1; i++) {
      const start = new THREE.Vector3(...nodes[sequence[i]].pos);
      const end = new THREE.Vector3(...nodes[sequence[i + 1]].pos);
      for (let t = 0; t <= 1; t += 0.02) {
        const p = new THREE.Vector3().lerpVectors(start, end, t);
        p.y += Math.sin(t * Math.PI) * 0.3;
        points.push(p);
      }
    }
    return points;
  }, [nodes]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Rotate scene slowly
    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.1;

    // Animate packet along path
    if (packetRef.current && packetPath.length > 0) {
      const pathIndex = Math.floor((t * 15) % packetPath.length);
      const pos = packetPath[pathIndex];
      packetRef.current.position.copy(pos);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Network edges (glowing lines) */}
      {edges.map((geo, i) => (
        <line key={i} geometry={geo}>
          <lineBasicMaterial
            color="#4f7df5"
            transparent
            opacity={0.3}
            linewidth={1}
          />
        </line>
      ))}

      {/* Network nodes */}
      {nodes.map((node, i) => (
        <group key={i} position={node.pos}>
          {/* Core */}
          <mesh>
            <octahedronGeometry args={[0.15, 0]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.9} />
          </mesh>
          {/* Glow */}
          <mesh>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshBasicMaterial
              color={node.color}
              transparent
              opacity={0.15}
            />
          </mesh>
          {/* Pulse ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.2, 0.3, 32]} />
            <meshBasicMaterial
              color={node.color}
              transparent
              opacity={0.1}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Point light */}
          <pointLight color={node.color} intensity={0.3} distance={3} />
        </group>
      ))}

      {/* Traveling packet */}
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
      <pointLight
        ref={(el) => {
          if (el && packetRef.current) {
            el.position.copy(packetRef.current.position);
          }
        }}
        color="#00d4ff"
        intensity={1}
        distance={2}
      />

      {/* Background particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array(
              Array.from({ length: 200 * 3 }, () => (Math.random() - 0.5) * 15)
            )}
            count={200}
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
