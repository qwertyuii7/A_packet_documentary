import { motion } from 'framer-motion';

export default function AnimatedText({ 
  children, 
  className = '', 
  as = 'div',
  variant = 'words', // 'words' | 'chars' | 'lines' | 'fade'
  delay = 0,
  stagger = 0.04,
  duration = 0.6,
  gradient = false,
  glow = false,
  style = {},
}) {
  const Tag = motion[as] || motion.div;

  if (variant === 'fade') {
    return (
      <Tag
        className={`${className} ${gradient ? 'text-gradient' : ''} ${glow ? 'text-glow' : ''}`}
        style={style}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </Tag>
    );
  }

  if (variant === 'words') {
    const text = typeof children === 'string' ? children : '';
    const words = text.split(' ');
    
    return (
      <Tag
        className={`${className} ${gradient ? 'text-gradient' : ''} ${glow ? 'text-glow' : ''}`}
        style={{ ...style, display: 'flex', flexWrap: 'wrap', gap: '0 0.3em' }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 25, filter: 'blur(4px)' },
              visible: { 
                opacity: 1, 
                y: 0, 
                filter: 'blur(0px)',
                transition: {
                  duration,
                  delay: delay + i * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }
              },
            }}
            style={{ display: 'inline-block' }}
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    );
  }

  if (variant === 'chars') {
    const text = typeof children === 'string' ? children : '';
    const chars = text.split('');

    return (
      <Tag
        className={`${className} ${gradient ? 'text-gradient' : ''} ${glow ? 'text-glow' : ''}`}
        style={style}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {chars.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: duration * 0.6,
                  delay: delay + i * (stagger * 0.5),
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
            style={{ display: 'inline-block', whiteSpace: 'pre' }}
          >
            {char}
          </motion.span>
        ))}
      </Tag>
    );
  }

  // Default: lines variant
  return (
    <Tag
      className={`${className} ${gradient ? 'text-gradient' : ''} ${glow ? 'text-glow' : ''}`}
      style={style}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
