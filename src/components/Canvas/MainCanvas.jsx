import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import SceneManager from './SceneManager';
import { SCENE } from '../../utils/constants';

export default function MainCanvas() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{
          fov: SCENE.camera.fov,
          near: SCENE.camera.near,
          far: SCENE.camera.far,
          position: SCENE.camera.position,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        style={{ pointerEvents: 'none' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.15} color={SCENE.colors.ambient} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color={SCENE.colors.point1} />
        <pointLight position={[-10, -5, 5]} intensity={0.3} color={SCENE.colors.point2} />

        {/* Scene Manager controls which scene is visible */}
        <SceneManager />

        {/* Post-processing */}
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={SCENE.bloom.intensity}
            luminanceThreshold={SCENE.bloom.luminanceThreshold}
            luminanceSmoothing={SCENE.bloom.luminanceSmoothing}
            mipmapBlur
          />
          <Vignette
            offset={0.3}
            darkness={0.7}
            blendFunction={BlendFunction.NORMAL}
          />
          <ChromaticAberration
            offset={[0.0005, 0.0005]}
            blendFunction={BlendFunction.NORMAL}
          />
        </EffectComposer>

        <Preload all />
      </Canvas>
    </div>
  );
}
