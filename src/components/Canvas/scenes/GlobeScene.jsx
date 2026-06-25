import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function GlobeScene({ visible, progress }) {
  const groupRef = useRef();
  const globeRef = useRef();
  const arcsRef = useRef([]);

  // City positions on globe (lat/lng to 3D)
  const cities = useMemo(() => {
    const toPosition = (lat, lng, radius = 2) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    return [
      { name: 'New York', pos: toPosition(40.7, -74) },
      { name: 'London', pos: toPosition(51.5, -0.1) },
      { name: 'Tokyo', pos: toPosition(35.7, 139.7) },
      { name: 'Sydney', pos: toPosition(-33.9, 151.2) },
      { name: 'Mumbai', pos: toPosition(19.1, 72.9) },
      { name: 'São Paulo', pos: toPosition(-23.5, -46.6) },
      { name: 'Singapore', pos: toPosition(1.3, 103.8) },
      { name: 'Dubai', pos: toPosition(25.2, 55.3) },
    ];
  }, []);

  // Connection arcs
  const arcs = useMemo(() => {
    const connections = [[0,1],[1,4],[4,6],[6,2],[2,3],[0,5],[1,7],[7,4]];
    return connections.map(([a, b]) => {
      const start = cities[a].pos;
      const end = cities[b].pos;
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(3.2); // Arc height
      
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return curve;
    });
  }, [cities]);

  // Globe wireframe
  const globeGeometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2, 3);
    return geo;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    const t = state.clock.elapsedTime;

    // Slow rotation synced to scroll
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.05 + progress * Math.PI * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -1]}>
      {/* Globe wireframe */}
      <mesh ref={globeRef}>
        <icosahedronGeometry args={[2, 4]} />
        <meshBasicMaterial
          color="#1a2a4a"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Globe atmosphere */}
      <mesh>
        <sphereGeometry args={[2.1, 32, 32]} />
        <meshBasicMaterial
          color="#4f7df5"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Outer glow */}
      <mesh>
        <sphereGeometry args={[2.3, 32, 32]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.02}
          side={THREE.BackSide}
        />
      </mesh>

      {/* City points */}
      <group ref={globeRef}>
        {cities.map((city, i) => (
          <group key={i} position={city.pos}>
            <mesh>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color="#00d4ff" />
            </mesh>
            {/* Glow */}
            <mesh>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshBasicMaterial
                color="#00d4ff"
                transparent
                opacity={0.3}
              />
            </mesh>
            <pointLight color="#00d4ff" intensity={0.2} distance={1} />
          </group>
        ))}

        {/* Connection arcs */}
        {arcs.map((curve, i) => (
          <mesh key={`arc-${i}`}>
            <tubeGeometry args={[curve, 32, 0.008, 4, false]} />
            <meshBasicMaterial
              color="#4f7df5"
              transparent
              opacity={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Satellite dots */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2;
        return (
          <mesh key={`sat-${i}`} position={[
            Math.cos(angle) * 3,
            Math.sin(angle * 0.7) * 0.5,
            Math.sin(angle) * 3,
          ]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#ff6b35" />
          </mesh>
        );
      })}

      {/* Background stars */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={new Float32Array(
              Array.from({ length: 300 * 3 }, () => (Math.random() - 0.5) * 30)
            )}
            count={300}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.008}
          color="#ffffff"
          transparent
          opacity={0.3}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}
