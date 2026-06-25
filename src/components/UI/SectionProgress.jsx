import { motion } from 'framer-motion';
import { SECTIONS } from '../../utils/constants';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import './SectionProgress.css';

export default function SectionProgress() {
  const { currentSection, progress } = useScrollProgress();

  const handleClick = (index) => {
    const target = document.getElementById(SECTIONS[index].id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className="section-progress"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
    >
      {SECTIONS.map((section, i) => (
        <button
          key={section.id}
          className={`section-progress__dot ${i === currentSection ? 'active' : ''} ${i < currentSection ? 'past' : ''}`}
          onClick={() => handleClick(i)}
          title={section.label}
          aria-label={`Navigate to ${section.label}`}
        >
          <span
            className="section-progress__fill"
            style={{
              background: section.color,
              boxShadow: i === currentSection ? `0 0 12px ${section.color}` : 'none',
            }}
          />
          <motion.span
            className="section-progress__label"
            initial={{ opacity: 0, x: -10 }}
            animate={{
              opacity: i === currentSection ? 1 : 0,
              x: i === currentSection ? 0 : -10,
            }}
            transition={{ duration: 0.3 }}
          >
            {section.label}
          </motion.span>
        </button>
      ))}
      <div className="section-progress__line">
        <motion.div
          className="section-progress__line-fill"
          style={{ scaleY: progress }}
        />
      </div>
    </motion.nav>
  );
}
