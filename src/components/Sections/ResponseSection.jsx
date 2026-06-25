import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import './Sections.css';

export default function ResponseSection() {
  return (
    <section id="response" className="section response-section">
      <div className="section-content response-content">
        <div className="section-header section-header--center">
          <AnimatedText as="span" variant="fade" className="section-label section-label--orange">
            Response Generation
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title section-title--large" stagger={0.06}>
            Data Transforms
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.4}>
            Raw data is transformed into structured response packets — HTML, CSS, JavaScript, images — everything needed to render a complete webpage.
          </AnimatedText>
        </div>

        <div className="transform-visual">
          {['Request Parsed', 'Data Retrieved', 'Response Built', 'Packets Formed'].map((step, i) => (
            <motion.div
              key={i}
              className="transform-step"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="transform-number">{String(i + 1).padStart(2, '0')}</div>
              <div className="transform-line" />
              <span className="transform-label">{step}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
