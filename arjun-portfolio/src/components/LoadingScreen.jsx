import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let frame;
    let start = null;
    const duration = 1800;

    const tick = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.round(pct));

      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        // Start fade-out, then call onComplete
        setFading(true);
        setTimeout(() => {
          onComplete();
        }, 500);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'linear-gradient(135deg, #0f0824 0%, #1a0533 50%, #0d1b3e 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.5s ease',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {/* Logo circle */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #8B5CF6, #3B82F6, #22D3EE)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.2rem',
          fontWeight: 900,
          color: '#fff',
          fontFamily: 'Space Grotesk, sans-serif',
          boxShadow: '0 0 40px rgba(139,92,246,0.6)',
        }}
      >
        A
      </div>

      {/* Name */}
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.8rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #8B5CF6, #3B82F6, #22D3EE)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: 0,
          }}
        >
          Arjun P
        </h1>
        <p
          style={{
            color: 'rgba(255,255,255,0.4)',
            fontSize: '0.78rem',
            letterSpacing: '0.2em',
            marginTop: '0.3rem',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          PORTFOLIO
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ width: 200 }}>
        <div
          style={{
            height: 3,
            borderRadius: 2,
            background: 'rgba(255,255,255,0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #8B5CF6, #3B82F6, #22D3EE)',
              borderRadius: 2,
              transition: 'width 0.08s linear',
            }}
          />
        </div>
        <p
          style={{
            textAlign: 'right',
            marginTop: '0.4rem',
            color: 'rgba(255,255,255,0.3)',
            fontSize: '0.7rem',
            fontFamily: 'monospace',
          }}
        >
          {progress}%
        </p>
      </div>

      {/* Dots */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: ['#8B5CF6', '#3B82F6', '#22D3EE'][i],
              animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
