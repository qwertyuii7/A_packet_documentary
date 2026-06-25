import GlassCard from '../UI/GlassCard';
import AnimatedText from '../UI/AnimatedText';
import './Sections.css';

export default function NetworkSection() {
  const nodes = [
    {
      icon: '📡',
      label: 'Router',
      title: 'Local Router',
      description: 'Your packet exits the local network, navigating through NAT translation and firewall rules.',
      color: 'rgba(79, 125, 245, 0.15)',
    },
    {
      icon: '🏢',
      label: 'ISP',
      title: 'Internet Service Provider',
      description: 'The ISP routes your packet through its backbone, applying QoS policies and traffic shaping.',
      color: 'rgba(0, 212, 255, 0.15)',
    },
    {
      icon: '⚡',
      label: 'Fiber',
      title: 'Fiber Infrastructure',
      description: 'Light pulses carry your data through glass fiber at 200,000 km/s across vast distances.',
      color: 'rgba(123, 94, 167, 0.15)',
    },
  ];

  return (
    <section id="network" className="section network-section">
      <div className="section-content">
        <div className="section-header section-header--right">
          <AnimatedText as="span" variant="fade" className="section-label">
            Network Layer
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title" stagger={0.05}>
            Traversing the Network
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.3}>
            Your packet navigates a complex web of routers, switches, and fiber optic cables spanning continents.
          </AnimatedText>
        </div>

        <div className="cards-flow">
          {nodes.map((node, i) => (
            <GlassCard
              key={i}
              delay={0.2 + i * 0.2}
              direction={i % 2 === 0 ? 'left' : 'right'}
              glow
              glowColor={node.color}
              className="card-flow-item"
            >
              <div className="card-flow-content">
                <div className="card-icon">{node.icon}</div>
                <div>
                  <span className="card-label">{node.label}</span>
                  <h3>{node.title}</h3>
                  <p>{node.description}</p>
                </div>
              </div>
              {i < nodes.length - 1 && <div className="card-flow-connector" />}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
