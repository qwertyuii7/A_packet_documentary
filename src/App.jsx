import { useState, useCallback, Suspense } from 'react';
import ScrollManager from './components/Layout/ScrollManager';
import LoadingScreen from './components/Layout/LoadingScreen';
import Navbar from './components/Layout/Navbar';
import MainCanvas from './components/Canvas/MainCanvas';
import SectionProgress from './components/UI/SectionProgress';
import HeroSection from './components/Sections/HeroSection';
import DeviceSection from './components/Sections/DeviceSection';
import NetworkSection from './components/Sections/NetworkSection';
import UnderseaSection from './components/Sections/UnderseaSection';
import GlobeSection from './components/Sections/GlobeSection';
import DataCenterSection from './components/Sections/DataCenterSection';
import ResponseSection from './components/Sections/ResponseSection';
import ReturnSection from './components/Sections/ReturnSection';
import FinalSection from './components/Sections/FinalSection';
import './styles/global.css';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <LoadingScreen onComplete={handleLoadComplete} />

      {isLoaded && (
        <ScrollManager>
          <Navbar />

          {/* Fixed 3D Canvas */}
          <Suspense fallback={null}>
            <MainCanvas />
          </Suspense>

          {/* Section Progress Navigation */}
          <SectionProgress />

          {/* Scrollable Sections */}
          <main>
            <HeroSection />
            <DeviceSection />
            <NetworkSection />
            <UnderseaSection />
            <GlobeSection />
            <DataCenterSection />
            <ResponseSection />
            <ReturnSection />
            <FinalSection />
          </main>
        </ScrollManager>
      )}
    </>
  );
}

export default App;
