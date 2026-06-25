import { motion } from 'framer-motion';
import './ScrollIndicator.css';

export default function ScrollIndicator({ visible = true }) {
  return (
    <motion.div
      className="scroll-indicator"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 10 }}
      transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="scroll-indicator__mouse">
        <motion.div
          className="scroll-indicator__wheel"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <motion.span
        className="scroll-indicator__text"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Scroll to explore
      </motion.span>
      <div className="scroll-indicator__chevrons">
        {[0, 1, 2].map((i) => (
          <motion.svg
            key={i}
            width="16"
            height="8"
            viewBox="0 0 16 8"
            fill="none"
            animate={{ opacity: [0.2, 0.7, 0.2], y: [0, 3, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          >
            <path d="M1 1L8 7L15 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </motion.svg>
        ))}
      </div>
    </motion.div>
  );
}
