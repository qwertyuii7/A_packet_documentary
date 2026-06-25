import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import GlassCard from '../UI/GlassCard';
import './Sections.css';

export default function UnderseaSection() {
  return (
    <section id="undersea" className="section undersea-section">
      <div className="section-content undersea-content">
        <div className="section-header section-header--center">
          <AnimatedText as="span" variant="fade" className="section-label section-label--blue">
            Undersea Infrastructure
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title section-title--large" stagger={0.06}>
            Crossing the Ocean Floor
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.4}>
            Over 1.3 million kilometers of submarine cables carry 99% of intercontinental data traffic across the world's oceans.
          </AnimatedText>
        </div>

        <div className="undersea-stats">
          {[
            { value: '1.3M', unit: 'km', label: 'Of submarine cables worldwide' },
            { value: '99%', unit: '', label: 'Of intercontinental data flows' },
            { value: '8,000', unit: 'm', label: 'Maximum depth of cables' },
            { value: '200k', unit: 'km/s', label: 'Speed of light in fiber' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="stat-value text-gradient">
                {stat.value}<span className="stat-unit">{stat.unit}</span>
              </span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <GlassCard delay={0.6} className="undersea-card">
          <div className="depth-indicator">
            <div className="depth-marker" style={{ '--depth': '0%' }}>Surface</div>
            <div className="depth-marker" style={{ '--depth': '25%' }}>1,000m</div>
            <div className="depth-marker" style={{ '--depth': '50%' }}>3,000m</div>
            <div className="depth-marker" style={{ '--depth': '75%' }}>6,000m</div>
            <div className="depth-marker" style={{ '--depth': '100%' }}>8,000m</div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
