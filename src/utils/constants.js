// Section configurations
export const SECTIONS = [
  { id: 'hero', label: 'The Journey Begins', color: '#4f7df5' },
  { id: 'device', label: 'Your Device', color: '#00d4ff' },
  { id: 'network', label: 'Network Layer', color: '#7b5ea7' },
  { id: 'undersea', label: 'Undersea Cables', color: '#0066cc' },
  { id: 'globe', label: 'Global Internet', color: '#00e676' },
  { id: 'datacenter', label: 'Data Center', color: '#e84393' },
  { id: 'response', label: 'Response', color: '#ff6b35' },
  { id: 'return', label: 'Return Journey', color: '#00d4ff' },
  { id: 'final', label: 'The Reveal', color: '#f0f0f5' },
];

// Animation timing
export const TIMING = {
  sectionDuration: 1, // Normalized per section
  transitionOverlap: 0.1,
  textRevealDuration: 0.8,
  textRevealStagger: 0.05,
  cardEnterDuration: 0.6,
  cardEnterStagger: 0.15,
};

// 3D Scene parameters
export const SCENE = {
  camera: {
    fov: 60,
    near: 0.1,
    far: 1000,
    position: [0, 0, 5],
  },
  particles: {
    count: 500,
    size: 0.015,
    speed: 0.3,
    opacity: 0.4,
  },
  bloom: {
    intensity: 1.2,
    luminanceThreshold: 0.2,
    luminanceSmoothing: 0.9,
  },
  colors: {
    ambient: '#111122',
    point1: '#4f7df5',
    point2: '#00d4ff',
    point3: '#7b5ea7',
  },
};

// Easing presets for GSAP
export const EASING = {
  smooth: 'power3.out',
  snappy: 'power4.out',
  elastic: 'elastic.out(1, 0.5)',
  cinematic: 'power2.inOut',
  dramatic: 'expo.out',
};
