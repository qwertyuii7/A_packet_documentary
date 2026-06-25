import { motion } from 'framer-motion';
import AnimatedText from '../UI/AnimatedText';
import GlassCard from '../UI/GlassCard';
import './Sections.css';

export default function DataCenterSection() {
  const processes = [
    { icon: '🔒', title: 'TLS Decryption', description: 'Encrypted payload is decrypted using the server\'s private key.', status: 'Complete' },
    { icon: '⚖️', title: 'Load Balancer', description: 'Traffic is distributed across thousands of servers for optimal performance.', status: 'Routing' },
    { icon: '💾', title: 'Database Query', description: 'The request triggers complex database queries across distributed systems.', status: 'Processing' },
    { icon: '🧠', title: 'Application Logic', description: 'Server-side code processes the request and prepares the response payload.', status: 'Computing' },
  ];

  return (
    <section id="datacenter" className="section datacenter-section">
      <div className="section-content">
        <div className="section-header">
          <AnimatedText as="span" variant="fade" className="section-label section-label--pink">
            Data Center
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title" stagger={0.05}>
            Inside the Machine
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.3}>
            Your packet arrives at a hyperscale data center — a cathedral of computation housing millions of processors working in concert.
          </AnimatedText>
        </div>

        <div className="process-timeline">
          {processes.map((proc, i) => (
            <GlassCard key={i} delay={0.2 + i * 0.15} direction="left" glow glowColor="rgba(232, 67, 147, 0.12)">
              <div className="process-item">
                <div className="process-icon">{proc.icon}</div>
                <div className="process-content">
                  <div className="process-header">
                    <h3>{proc.title}</h3>
                    <motion.span
                      className="process-status"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {proc.status}
                    </motion.span>
                  </div>
                  <p>{proc.description}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
