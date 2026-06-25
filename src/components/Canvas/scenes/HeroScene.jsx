import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Particles from '../Particles';

export default function HeroScene({ visible, progress }) {
  const groupRef = useRef();
  const raysRef = useRef();

  // Volumetric light rays
  const rayMaterial = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.15 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float ray = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.5, vUv.y);
        ray *= smoothstep(0.3, 0.5, vUv.x) * smoothstep(0.7, 0.5, vUv.x);
        ray *= sin(vUv.y * 3.14159 + uTime * 0.5) * 0.5 + 0.5;
        vec3 color = mix(vec3(0.31, 0.49, 0.96), vec3(0.0, 0.83, 1.0), vUv.y);
        gl_FragColor = vec4(color, ray * uOpacity);
      }
    `,
  }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.visible = visible;
    if (!visible) return;

    rayMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    rayMaterial.uniforms.uOpacity.value = 0.15 * (1 - progress * 0.5);

    // Camera drift
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.08) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <Particles
        count={600}
        size={0.012}
        color="#4f7df5"
        secondaryColor="#00d4ff"
        spread={20}
        speed={0.15}
        opacity={0.5}
      />

      {/* Light rays */}
      {[-2, -0.5, 1, 2.5].map((x, i) => (
        <mesh
          key={i}
          ref={i === 0 ? raysRef : undefined}
          position={[x, 0, -5]}
          rotation={[0, 0, (i - 1.5) * 0.15]}
        >
          <planeGeometry args={[0.3, 12]} />
          <primitive object={rayMaterial.clone()} />
        </mesh>
      ))}

      {/* Central glow orb */}
      <mesh position={[0, 0, -3]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color="#4f7df5"
          transparent
          opacity={0.08}
        />
      </mesh>
      <mesh position={[0, 0, -3]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}
