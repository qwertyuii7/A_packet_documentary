import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { SECTIONS } from '../../utils/constants';
import './Navbar.css';

export default function Navbar() {
  const { currentSection, progress } = useScrollProgress();
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setHidden(current > lastScroll && current > 100);
      setLastScroll(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="navbar__inner">
        <div className="navbar__logo">
          <div className="navbar__logo-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="3" fill="url(#logo-grad)" />
              <circle cx="10" cy="10" r="8" stroke="url(#logo-grad)" strokeWidth="1" opacity="0.5" />
              <circle cx="10" cy="10" r="5.5" stroke="url(#logo-grad)" strokeWidth="0.5" opacity="0.3" />
              <defs>
                <linearGradient id="logo-grad" x1="0" y1="0" x2="20" y2="20">
                  <stop stopColor="#4f7df5" />
                  <stop offset="1" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="navbar__logo-text">Packet Journey</span>
        </div>

        <div className="navbar__section-label">
          <motion.span
            key={currentSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {SECTIONS[currentSection]?.label || ''}
          </motion.span>
        </div>

        <div className="navbar__progress">
          <span className="navbar__progress-text">
            {String(currentSection + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
          </span>
          <div className="navbar__progress-bar">
            <motion.div
              className="navbar__progress-fill"
              animate={{ scaleX: progress }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
