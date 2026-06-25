import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import HeroScene from './scenes/HeroScene';
import DeviceScene from './scenes/DeviceScene';
import NetworkScene from './scenes/NetworkScene';
import UnderseaScene from './scenes/UnderseaScene';
import GlobeScene from './scenes/GlobeScene';
import DataCenterScene from './scenes/DataCenterScene';
import ResponseScene from './scenes/ResponseScene';
import ReturnScene from './scenes/ReturnScene';
import FinalScene from './scenes/FinalScene';

export default function SceneManager() {
  const groupRef = useRef();
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionProgress, setSectionProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const viewportCenter = scrollTop + window.innerHeight / 2;
      const sections = document.querySelectorAll('.section');
      
      let active = 0;
      let progress = 0;

      sections.forEach((section, i) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const bottom = top + height;
        
        if (viewportCenter >= top && viewportCenter < bottom) {
          active = i;
          progress = Math.min(1, Math.max(0, (viewportCenter - top) / height));
        }
      });

      setCurrentSection(active);
      setSectionProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Subtle camera breathing
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    state.camera.position.y = Math.cos(state.clock.elapsedTime * 0.08) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <HeroScene
        visible={currentSection === 0}
        progress={sectionProgress}
      />
      <DeviceScene
        visible={currentSection === 1}
        progress={sectionProgress}
      />
      <NetworkScene
        visible={currentSection === 2}
        progress={sectionProgress}
      />
      <UnderseaScene
        visible={currentSection === 3}
        progress={sectionProgress}
      />
      <GlobeScene
        visible={currentSection === 4}
        progress={sectionProgress}
      />
      <DataCenterScene
        visible={currentSection === 5}
        progress={sectionProgress}
      />
      <ResponseScene
        visible={currentSection === 6}
        progress={sectionProgress}
      />
      <ReturnScene
        visible={currentSection === 7}
        progress={sectionProgress}
      />
      <FinalScene
        visible={currentSection === 8}
        progress={sectionProgress}
      />
    </group>
  );
}
