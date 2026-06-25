import { motion } from 'framer-motion';
import './GlassCard.css';

export default function GlassCard({ 
  children, 
  className = '', 
  delay = 0, 
  direction = 'up',
  glow = false,
  glowColor = 'rgba(79, 125, 245, 0.15)',
  style = {},
  ...props 
}) {
  const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  const offset = directionMap[direction] || directionMap.up;

  return (
    <motion.div
      className={`glass-card ${glow ? 'glass-card--glow' : ''} ${className}`}
      style={{ 
        '--glow-color': glowColor,
        ...style 
      }}
      initial={{ opacity: 0, ...offset, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      {...props}
    >
      {glow && <div className="glass-card__glow-border" />}
      {children}
    </motion.div>
  );
}
