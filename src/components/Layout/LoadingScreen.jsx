import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> revealing -> done

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerating progress
        const increment = prev < 60 ? 2 : prev < 90 ? 3 : 5;
        return Math.min(100, prev + increment);
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setPhase('revealing'), 300);
      setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 1500);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="loading-screen__content">
            {/* Animated rings */}
            <div className="loading-screen__rings">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="loading-screen__ring"
                  style={{ '--ring-index': i }}
                  animate={{
                    rotate: [0, 360],
                    scale: phase === 'revealing' ? [1, 2] : 1,
                    opacity: phase === 'revealing' ? [1, 0] : 1,
                  }}
                  transition={{
                    rotate: { duration: 3 + i, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 1, ease: [0.76, 0, 0.24, 1] },
                    opacity: { duration: 1, ease: [0.76, 0, 0.24, 1] },
                  }}
                />
              ))}
            </div>

            {/* Progress text */}
            <motion.div
              className="loading-screen__progress"
              animate={{
                opacity: phase === 'revealing' ? 0 : 1,
                scale: phase === 'revealing' ? 0.8 : 1,
              }}
              transition={{ duration: 0.5 }}
            >
              <span className="loading-screen__number">
                {String(Math.floor(progress)).padStart(3, '0')}
              </span>
              <span className="loading-screen__label">Initializing Journey</span>
            </motion.div>

            {/* Progress bar */}
            <div className="loading-screen__bar">
              <motion.div
                className="loading-screen__bar-fill"
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: progress / 100,
                  opacity: phase === 'revealing' ? 0 : 1,
                }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
