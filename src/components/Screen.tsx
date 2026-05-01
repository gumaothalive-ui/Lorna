import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScreenProps {
  children: ReactNode;
  style?: React.CSSProperties;
}

const fadeVariants = {
  hidden:  { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  exit:    { opacity: 0, y: -20, filter: 'blur(8px)' },
};

export default function Screen({ children, style }: ScreenProps) {
  return (
    <motion.div
      variants={fadeVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        zIndex: 10,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
