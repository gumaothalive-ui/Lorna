import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Screen from './components/Screen';
import Typewriter from './components/Typewriter';
import HeartParticles from './components/HeartParticles';
import ForgiveScreen from './components/ForgiveScreen';
import './index.css';

// "take me on a date" starts at ~38s in the song
const SONG_START_TIME = 38;

// Shared text styles
const heading = {
  fontSize: 'clamp(1.6rem, 5.5vw, 2.8rem)',
  fontWeight: 700,
  color: '#881337',
  lineHeight: 1.45,
  letterSpacing: '-0.01em',
} as const;

const subText = {
  fontSize: 'clamp(0.95rem, 3vw, 1.2rem)',
  color: '#be185d',
  fontWeight: 400,
  lineHeight: 1.8,
  opacity: 0.85,
} as const;

const label = {
  fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
  color: '#e11d48',
  letterSpacing: '0.14em',
  textTransform: 'uppercase' as const,
  fontWeight: 500,
  opacity: 0.6,
  marginBottom: '0.75rem',
  display: 'block',
} as const;

const continueBtn = {
  marginTop: '2.5rem',
  padding: '0.85rem 2.4rem',
  background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
  color: '#fff',
  border: 'none',
  borderRadius: '50px',
  fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)',
  fontFamily: 'Poppins, sans-serif',
  fontWeight: 600,
  letterSpacing: '0.04em',
  cursor: 'pointer',
  boxShadow: '0 8px 28px rgba(244,63,94,0.38)',
  transition: 'transform 0.18s ease, box-shadow 0.18s ease',
} as const;

const card = {
  background: 'rgba(255,255,255,0.55)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  borderRadius: '28px',
  border: '1px solid rgba(255,255,255,0.7)',
  padding: 'clamp(2rem, 6vw, 3.5rem) clamp(1.5rem, 5vw, 3rem)',
  maxWidth: '520px',
  width: '100%',
  boxShadow: '0 20px 60px rgba(244,63,94,0.1), 0 4px 16px rgba(0,0,0,0.06)',
} as const;

const TOTAL_SCREENS = 7;

export default function App() {
  const [screen, setScreen] = useState(-1); // Start at -1 for the gate screen
  const [typewriterDone, setTypewriterDone] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // We'll trigger play on the first button click instead of useEffect autoplay
  const startExperience = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = SONG_START_TIME;
      audio.volume = 0.55;
      audio.loop = true;
      audio.play().catch(e => console.error("Audio play failed:", e));
    }
    setScreen(0);
  };

  const next = () => {
    setTypewriterDone(false);
    setScreen(s => s + 1);
  };

  const progressDots = (current: number) => (
    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '2rem' }}>
      {Array.from({ length: TOTAL_SCREENS }, (_, i) => (
        <div key={i} style={{
          width: i === current ? '20px' : '7px',
          height: '7px',
          borderRadius: '4px',
          background: i === current ? '#f43f5e' : 'rgba(244,63,94,0.25)',
          transition: 'all 0.4s ease',
        }} />
      ))}
    </div>
  );

  return (
    <>
      {/* Background audio — always plays, no mute option */}
      <audio ref={audioRef} src="/dear-future-husband.mp3" preload="auto" />

      <HeartParticles count={15} />

      <AnimatePresence mode="wait">

        {/* ── Screen -1: Gate Screen ── */}
        {screen === -1 && (
          <Screen key="gate">
            <div style={{ ...card, textAlign: 'center', cursor: 'pointer' }} onClick={startExperience}>
              <h1 style={{ ...heading, fontSize: 'clamp(2rem, 6vw, 3.2rem)', marginBottom: '1rem' }}>
                For Lorna 💌
              </h1>
              <p style={{ ...subText, marginBottom: '2rem' }}>
                Tap anywhere to open
              </p>
              <button
                style={{ ...continueBtn, marginTop: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  startExperience();
                }}
              >
                Open ❤️
              </button>
            </div>
          </Screen>
        )}

        {/* ── Screen 0: Hello ── */}
        {screen === 0 && (
          <Screen key="s0">
            <div style={card}>
              <span style={label}>a message for you</span>
              <h1 style={{ ...heading, fontSize: 'clamp(2rem, 6vw, 3.2rem)', marginBottom: '0.5rem' }}>
                Hi Pumpkin ❤️
              </h1>
              <p style={{ ...subText, marginTop: '0.5rem' }}>
                I made this just for you...
              </p>
              <button
                id="btn-continue-0"
                style={continueBtn}
                onMouseEnter={e => {
                  (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
                  (e.target as HTMLButtonElement).style.boxShadow = '0 12px 36px rgba(244,63,94,0.5)';
                }}
                onMouseLeave={e => {
                  (e.target as HTMLButtonElement).style.transform = '';
                  (e.target as HTMLButtonElement).style.boxShadow = '0 8px 28px rgba(244,63,94,0.38)';
                }}
                onClick={next}
              >
                Continue ✨
              </button>
              {progressDots(0)}
            </div>
          </Screen>
        )}

        {/* ── Screen 1: Typewriter ── */}
        {screen === 1 && (
          <Screen key="s1">
            <div style={card}>
              <span style={label}>from the heart</span>
              <Typewriter
                text="I've been thinking a lot… and I know I messed up."
                speed={48}
                onDone={() => setTypewriterDone(true)}
                style={{ ...heading, fontSize: 'clamp(1.4rem, 4.5vw, 2.2rem)' }}
              />
              {typewriterDone && (
                <button id="btn-continue-1" style={continueBtn} onClick={next}>
                  Continue...
                </button>
              )}
              {progressDots(1)}
            </div>
          </Screen>
        )}

        {/* ── Screen 2 ── */}
        {screen === 2 && (
          <Screen key="s2">
            <div style={card}>
              <span style={label}>honestly</span>
              <Typewriter
                text="I hate that I hurt you. You didn't deserve that."
                speed={50}
                onDone={() => setTypewriterDone(true)}
                style={{ ...heading, fontSize: 'clamp(1.4rem, 4.5vw, 2.2rem)' }}
              />
              {typewriterDone && (
                <button id="btn-continue-2" style={continueBtn} onClick={next}>
                  Continue...
                </button>
              )}
              {progressDots(2)}
            </div>
          </Screen>
        )}

        {/* ── Screen 3 ── */}
        {screen === 3 && (
          <Screen key="s3">
            <div style={card}>
              <span style={label}>you mean the world to me</span>
              <Typewriter
                text="You mean so much to me, more than I say sometimes."
                speed={50}
                onDone={() => setTypewriterDone(true)}
                style={{ ...heading, fontSize: 'clamp(1.4rem, 4.5vw, 2.2rem)' }}
              />
              {typewriterDone && (
                <button id="btn-continue-3" style={continueBtn} onClick={next}>
                  Continue...
                </button>
              )}
              {progressDots(3)}
            </div>
          </Screen>
        )}

        {/* ── Screen 4: Pause + build ── */}
        {screen === 4 && (
          <Screen key="s4">
            <div style={card}>
              <span style={label}>so...</span>
              <Typewriter
                text="So this is me… genuinely saying…"
                speed={60}
                onDone={() => setTypewriterDone(true)}
                style={{ ...heading, fontSize: 'clamp(1.4rem, 4.5vw, 2.2rem)', fontStyle: 'italic' }}
              />
              {typewriterDone && (
                <button id="btn-continue-4" style={continueBtn} onClick={next}>
                  Continue...
                </button>
              )}
              {progressDots(4)}
            </div>
          </Screen>
        )}

        {/* ── Screen 5: BIG SORRY ── */}
        {screen === 5 && (
          <Screen key="s5">
            <div style={{ ...card, textAlign: 'center' }}>
              <div style={{
                fontSize: 'clamp(3.5rem, 14vw, 6rem)',
                marginBottom: '0.5rem',
                animation: 'bounce-gentle 2.5s ease-in-out infinite',
                lineHeight: 1,
              }}>
                ❤️
              </div>
              <h1 style={{
                fontSize: 'clamp(2.2rem, 8vw, 4.5rem)',
                fontWeight: 800,
                color: '#e11d48',
                animation: 'pulse-glow 2s ease-in-out infinite',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                marginBottom: '0.5rem',
              }}>
                I'm really sorry ❤️
              </h1>
              <p style={{ ...subText, marginTop: '0.75rem', fontStyle: 'italic' }}>
                From the bottom of my heart.
              </p>
              <button id="btn-continue-5" style={{ ...continueBtn, marginTop: '2rem' }} onClick={next}>
                One more thing...
              </button>
              {progressDots(5)}
            </div>
          </Screen>
        )}

        {/* ── Screen 6: Forgive ── */}
        {screen === 6 && (
          <Screen key="s6">
            <ForgiveScreen />
          </Screen>
        )}

      </AnimatePresence>
    </>
  );
}
