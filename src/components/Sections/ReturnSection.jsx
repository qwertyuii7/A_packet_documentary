import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import './Sections.css';

export default function ReturnSection() {
  return (
    <section id="return" className="section return-section">
      <div className="section-content return-content">
        <div className="section-header section-header--center">
          <AnimatedText as="span" variant="fade" className="section-label section-label--cyan">
            Return Journey
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title section-title--large" stagger={0.05}>
            Racing Back Home
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.3}>
            The response packets begin their return journey, traversing the same vast infrastructure in reverse — through data centers, undersea cables, and ISPs — back to your device.
          </AnimatedText>
        </div>

        <div className="speed-metrics">
          <motion.div
            className="speed-metric"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="speed-value text-glow-cyan">
              <motion.span
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                299,792
              </motion.span>
            </span>
            <span className="speed-unit">km/s</span>
            <span className="speed-label">Speed of Light in Fiber</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
