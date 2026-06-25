import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import ScrollIndicator from '../UI/ScrollIndicator';
import './Sections.css';

export default function HeroSection() {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [heroOpacity, setHeroOpacity] = useState(1);
  const [videoOpacity, setVideoOpacity] = useState(1);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowH = window.innerHeight;
      
      // Fade out hero content after first viewport
      const contentFade = Math.max(0, 1 - scrollTop / (windowH * 0.6));
      setHeroOpacity(contentFade);
      
      // Fade out video background over hero section (3x viewport height)
      const videoFade = Math.max(0, 1 - scrollTop / (windowH * 2.5));
      setVideoOpacity(videoFade);

      // Sync video to scroll
      if (!video || !video.duration) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = scrollTop / maxScroll;
      const videoFraction = Math.min(1, scrollFraction * 9);
      video.currentTime = videoFraction * video.duration;
    };

    video.addEventListener('loadedmetadata', () => {
      video.currentTime = 0;
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="section hero-section">
      {/* Scroll-synced video background */}
      <div className="hero-video-container" style={{ opacity: videoOpacity }}>
        <video
          ref={videoRef}
          src="/video/journey.mp4"
          muted
          playsInline
          preload="auto"
          className="hero-video"
        />
        <div className="hero-video-overlay" />
      </div>

      <div
        className="section-content hero-content"
        style={{ opacity: heroOpacity, pointerEvents: heroOpacity < 0.1 ? 'none' : 'auto' }}
      >
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-badge__dot" />
          Interactive Experience
        </motion.div>

        <AnimatedText
          as="h1"
          variant="words"
          className="hero-title"
          delay={0.7}
          stagger={0.06}
        >
          Every Click Begins a Journey
        </AnimatedText>

        <AnimatedText
          as="p"
          variant="fade"
          className="hero-subtitle"
          delay={1.2}
        >
          Follow a single internet request as it travels through devices, networks, oceans, and hyperscale data centers.
        </AnimatedText>

        <ScrollIndicator />
      </div>
    </section>
  );
}
