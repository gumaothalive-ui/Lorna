import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FLEE_MESSAGES = [
  'Nope 😅',
  'Try again 😂',
  'Nice try!',
  'Not a chance 🙈',
  'Run run run!',
  'You\'ll never catch me!',
  'Almost... nah! 😜',
];

export default function ForgiveScreen() {
  const [yesPresses, setYesPresses] = useState(0);
  const [noLabel, setNoLabel] = useState('No 😔');
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [forgiven, setForgiven] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const noRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const labelIdx = useRef(0);

  const yesScale = 1 + yesPresses * 0.18;

  const fleeNo = useCallback(() => {
    const container = containerRef.current;
    const btn = noRef.current;
    if (!container || !btn) return;

    const cw = container.clientWidth;
    const ch = container.clientHeight;
    const bw = btn.offsetWidth;
    const bh = btn.offsetHeight;

    const maxX = (cw / 2) - bw / 2 - 20;
    const maxY = (ch / 2) - bh / 2 - 20;

    const newX = (Math.random() - 0.5) * 2 * maxX;
    const newY = (Math.random() - 0.5) * 2 * maxY;

    setNoPos({ x: newX, y: newY });
    setYesPresses(p => p + 1);
    labelIdx.current = (labelIdx.current + 1) % FLEE_MESSAGES.length;
    setNoLabel(FLEE_MESSAGES[labelIdx.current]);
  }, []);

  const handleYes = () => {
    setForgiven(true);
    setShowHeartBurst(true);
    
    // Send email notification to gumaothalive@gmail.com
    fetch("https://formsubmit.co/ajax/gumaothalive@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: "SHE SAID YES! ❤️",
        message: "Lorna has clicked 'Yes' and forgiven you!",
        timestamp: new Date().toLocaleString()
      })
    }).catch(err => console.error("Failed to send notification:", err));
  };

  if (forgiven) {
    return <ForgivenScreen />;
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '2rem', zIndex: 10,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <p style={{
          fontSize: 'clamp(0.85rem, 2.5vw, 1rem)',
          color: '#be185d',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: 500,
          marginBottom: '1rem',
          opacity: 0.7,
        }}>
          The big question...
        </p>

        <h2 style={{
          fontSize: 'clamp(1.8rem, 6vw, 3rem)',
          fontWeight: 700,
          color: '#881337',
          lineHeight: 1.3,
          marginBottom: '3rem',
        }}>
          Can you forgive me? 💕
        </h2>

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          position: 'relative',
        }}>
          {/* YES button */}
          <motion.button
            id="btn-yes"
            onClick={handleYes}
            animate={{ scale: yesScale }}
            whileHover={{ scale: yesScale * 1.05 }}
            whileTap={{ scale: yesScale * 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            style={{
              padding: '0.9rem 2.2rem',
              fontSize: 'clamp(1rem, 3vw, 1.3rem)',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
              color: '#fff',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(244,63,94,0.45)',
              letterSpacing: '0.02em',
              position: 'relative',
              zIndex: 2,
            }}
          >
            Yes ❤️
          </motion.button>

          {/* NO button — flees on hover */}
          <motion.button
            ref={noRef}
            id="btn-no"
            onMouseEnter={fleeNo}
            onTouchStart={fleeNo}
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            style={{
              padding: '0.9rem 2.2rem',
              fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              background: 'rgba(255,255,255,0.6)',
              color: '#9f1239',
              border: '1.5px solid rgba(244,63,94,0.3)',
              borderRadius: '50px',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              position: 'relative',
              zIndex: 2,
              whiteSpace: 'nowrap',
              userSelect: 'none',
            }}
          >
            {noLabel}
          </motion.button>
        </div>

        {yesPresses > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: '2rem',
              fontSize: '0.85rem',
              color: '#be185d',
              opacity: 0.6,
              fontStyle: 'italic',
            }}
          >
            {yesPresses === 1 && 'It keeps running away... 🙈'}
            {yesPresses === 2 && 'Almost impossible to click... 😅'}
            {yesPresses >= 3 && yesPresses < 6 && 'Just press Yes, it\'s the right choice 💕'}
            {yesPresses >= 6 && 'You know what to do... 😘'}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}

function ForgivenScreen() {
  const BURST_HEARTS = Array.from({ length: 24 }, (_, i) => i);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        position: 'fixed', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg, #fff0f5 0%, #fce7f3 50%, #f3e8ff 100%)',
        zIndex: 20, textAlign: 'center', padding: '2rem',
        overflow: 'hidden',
      }}
    >
      {/* Burst hearts */}
      {BURST_HEARTS.map(i => (
        <motion.span
          key={i}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
          animate={{
            opacity: 0,
            x: (Math.random() - 0.5) * window.innerWidth * 1.2,
            y: (Math.random() - 0.5) * window.innerHeight * 1.2,
            scale: 0.5 + Math.random() * 2,
          }}
          transition={{ duration: 1.5 + Math.random() * 1.5, ease: 'easeOut', delay: Math.random() * 0.4 }}
          style={{
            position: 'absolute',
            fontSize: `${16 + Math.random() * 24}px`,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {['❤️','💕','💖','🩷','💗','💝'][Math.floor(Math.random() * 6)]}
        </motion.span>
      ))}

      {/* Continuous floating hearts */}
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={`float-${i}`}
          style={{
            position: 'absolute',
            bottom: '-5%',
            left: `${Math.random() * 100}%`,
            fontSize: `${14 + Math.random() * 20}px`,
            animation: `floatUp ${6 + Math.random() * 8}s ${Math.random() * 4}s ease-in infinite`,
            opacity: 0,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {['❤️','💕','💖','🩷'][Math.floor(Math.random() * 4)]}
        </span>
      ))}

      {/* Glow backdrop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        style={{
          position: 'absolute',
          width: '60vw', height: '60vw',
          maxWidth: '400px', maxHeight: '400px',
          background: 'radial-gradient(circle, rgba(244,63,94,0.18) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: 'clamp(3rem, 12vw, 5rem)', marginBottom: '1.5rem', lineHeight: 1 }}
        >
          ❤️
        </motion.div>

        <h1 style={{
          fontSize: 'clamp(1.8rem, 6vw, 3rem)',
          fontWeight: 700,
          color: '#881337',
          lineHeight: 1.4,
          marginBottom: '1.2rem',
          animation: 'pulse-glow 2.5s ease-in-out infinite',
        }}>
          Thank you…
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 3.5vw, 1.4rem)',
          color: '#9f1239',
          fontWeight: 400,
          lineHeight: 1.7,
          maxWidth: '420px',
          margin: '0 auto',
          fontStyle: 'italic',
        }}>
          "I promise I'll do better." 💕
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            marginTop: '2.5rem',
            fontSize: '0.85rem',
            color: '#be185d',
            opacity: 0.55,
            letterSpacing: '0.08em',
          }}
        >
          Made with all my love ❤️
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
