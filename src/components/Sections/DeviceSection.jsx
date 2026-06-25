import GlassCard from '../UI/GlassCard';
import AnimatedText from '../UI/AnimatedText';
import './Sections.css';

export default function DeviceSection() {
  const cards = [
    {
      icon: '🌐',
      label: 'Step 01',
      title: 'Browser Request',
      description: 'Your browser translates the URL into an HTTP request, packaging your intent into structured data packets.',
    },
    {
      icon: '🔍',
      label: 'Step 02',
      title: 'DNS Lookup',
      description: 'A Domain Name System query resolves the human-readable address into a machine-readable IP address.',
    },
    {
      icon: '📦',
      label: 'Step 03',
      title: 'Packet Creation',
      description: 'Your request is split into TCP packets, each tagged with source, destination, and sequence information.',
    },
  ];

  return (
    <section id="device" className="section device-section">
      <div className="section-content">
        <div className="section-header">
          <AnimatedText as="span" variant="fade" className="section-label" delay={0.1}>
            Your Device
          </AnimatedText>
          <AnimatedText as="h2" variant="words" className="section-title" delay={0.2} stagger={0.05}>
            Where the Journey Begins
          </AnimatedText>
          <AnimatedText as="p" variant="fade" className="section-description" delay={0.4}>
            Every internet journey starts with a single action — a click, a tap, a keystroke that sets billions of operations in motion.
          </AnimatedText>
        </div>

        <div className="cards-grid cards-grid--3">
          {cards.map((card, i) => (
            <GlassCard key={i} delay={0.3 + i * 0.15} glow glowColor="rgba(0, 212, 255, 0.12)">
              <div className="card-icon">{card.icon}</div>
              <span className="card-label">{card.label}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
