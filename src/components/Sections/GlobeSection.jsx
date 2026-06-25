import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import './Sections.css';

export default function GlobeSection() {
  const connections = [
    { from: 'New York', to: 'London', latency: '76ms' },
    { from: 'London', to: 'Mumbai', latency: '124ms' },
    { from: 'Mumbai', to: 'Singapore', latency: '58ms' },
    { from: 'Singapore', to: 'Tokyo', latency: '71ms' },
  ];

  return (
    <section id="globe" className="section globe-section">
      <div className="section-content globe-content">
        <div className="section-header">
          <AnimatedText as="span" variant="fade" className="section-label section-label--green">
            Global Internet
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title" stagger={0.05}>
            A Planet Connected
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.3}>
            Your packet traverses global infrastructure, hopping between continents through a vast network of interconnected systems.
          </AnimatedText>
        </div>

        <div className="connection-list">
          {connections.map((conn, i) => (
            <motion.div
              key={i}
              className="connection-item glass"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="connection-from">{conn.from}</span>
              <div className="connection-line">
                <div className="connection-dot" />
                <div className="connection-dash" />
                <motion.div
                  className="connection-packet"
                  animate={{ left: ['0%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5, ease: 'linear' }}
                />
                <div className="connection-dash" />
                <div className="connection-dot" />
              </div>
              <span className="connection-to">{conn.to}</span>
              <span className="connection-latency">{conn.latency}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
