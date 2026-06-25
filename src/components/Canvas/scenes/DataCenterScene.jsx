import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DataCenterScene({ visible, progress }) {
  const groupRef = useRef();

  // Server rack positions
  const racks = useMemo(() => {
    const result = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        result.push({
          position: [
            (col - 2.5) * 1.2,
            0,
            (row - 1) * 2.5 - 3,
          ],
          ledColors: Array.from({ length: 8 }, () =>
            Math.random() > 0.3 ? '#00e676' : Math.random() > 0.5 ? '#ff6b35' : '#4f7df5'
          ),
        });
      }
    }
    return result;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Flythrough between aisles
    groupRef.current.position.z = 2 + progress * 4;
    groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.03;
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color="#0a0a15"
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>

      {/* Floor grid */}
      <gridHelper
        args={[20, 40, '#1a1a3a', '#0d0d20']}
        position={[0, -0.99, 0]}
      />

      {/* Server racks */}
      {racks.map((rack, i) => (
        <group key={i} position={rack.position}>
          {/* Rack body */}
          <mesh>
            <boxGeometry args={[0.8, 2.5, 0.6]} />
            <meshStandardMaterial
              color="#12121f"
              metalness={0.7}
              roughness={0.4}
            />
          </mesh>

          {/* Front panel */}
          <mesh position={[0, 0, 0.31]}>
            <boxGeometry args={[0.75, 2.4, 0.01]} />
            <meshStandardMaterial
              color="#1a1a2e"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* LED indicators */}
          {rack.ledColors.map((ledColor, j) => (
            <mesh
              key={j}
              position={[0.3, -0.9 + j * 0.25, 0.32]}
            >
              <sphereGeometry args={[0.015, 8, 8]} />
              <meshBasicMaterial color={ledColor} />
            </mesh>
          ))}

          {/* Rack glow */}
          <pointLight
            position={[0, 0, 0.5]}
            intensity={0.1}
            color="#4f7df5"
            distance={2}
          />
        </group>
      ))}

      {/* Ceiling lights */}
      {[-3, 0, 3].map((x, i) => (
        <group key={`light-${i}`} position={[x, 2.5, -2]}>
          <mesh>
            <boxGeometry args={[0.1, 0.02, 6]} />
            <meshBasicMaterial color="#2a2a4a" />
          </mesh>
          <pointLight
            intensity={0.3}
            color="#4f7df5"
            distance={8}
          />
        </group>
      ))}

      {/* Data pulse light traveling through */}
      <pointLight
        position={[
          0,
          0,
          -2,
        ]}
        intensity={0.8}
        color="#00d4ff"
        distance={4}
      />

      {/* Ambient fog */}
      <fog attach="fog" args={['#050510', 5, 18]} />
    </group>
  );
}
