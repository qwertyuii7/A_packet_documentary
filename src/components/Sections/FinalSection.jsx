import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import './Sections.css';

export default function FinalSection() {
  return (
    <section id="final" className="section final-section">
      <div className="section-content final-content">
        <motion.div
          className="final-reveal"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatedText as="span" variant="fade" className="final-label" delay={0.3}>
            Journey Complete
          </AnimatedText>

          <AnimatedText
            as="h2"
            variant="words"
            className="final-title"
            delay={0.5}
            stagger={0.08}
            glow
          >
            The Internet Works Because Billions of Systems Cooperate in Milliseconds.
          </AnimatedText>

          <motion.div
            className="final-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2, duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          />

          <AnimatedText as="p" variant="fade" className="final-subtitle" delay={2.5}>
            From click to content in under 200 milliseconds — a journey spanning continents, oceans, and millions of interconnected systems.
          </AnimatedText>

          <motion.div
            className="final-cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 3, duration: 0.8 }}
          >
            <button className="final-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span>Experience Again</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 14V2M8 2L2 8M8 2L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
