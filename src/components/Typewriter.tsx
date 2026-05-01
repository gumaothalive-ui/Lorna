import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TypewriterProps {
  text: string;
  speed?: number;
  onDone?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export default function Typewriter({ text, speed = 45, onDone, className, style }: TypewriterProps) {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setDisplayed('');
    setIndex(0);
  }, [text]);

  useEffect(() => {
    if (index >= text.length) {
      onDone?.();
      return;
    }
    const timer = setTimeout(() => {
      setDisplayed(prev => prev + text[index]);
      setIndex(i => i + 1);
    }, speed);
    return () => clearTimeout(timer);
  }, [index, text, speed, onDone]);

  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={className}
      style={style}
    >
      {displayed}
      {index < text.length && (
        <span style={{
          display: 'inline-block',
          width: '2px',
          height: '1.1em',
          background: '#e11d48',
          marginLeft: '2px',
          verticalAlign: 'middle',
          animation: 'pulse-glow 1s infinite',
          borderRadius: '1px',
        }} />
      )}
    </motion.p>
  );
}
