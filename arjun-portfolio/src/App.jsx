import { useState, useEffect, Component } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

import './styles/global.css';
import './styles/animations.css';
import './styles/components.css';
import './styles/responsive.css';

// ─── Root error boundary ────────────────────────────────────────────────────
class ErrorBoundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(e) { return { err: e }; }
  componentDidCatch(err, info) {
    console.error('Portfolio render error:', err, info);
  }
  render() {
    if (this.state.err) {
      return (
        <div style={{
          minHeight: '100vh', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(135deg,#0f0824,#1a0533)',
          color: '#fff', fontFamily: 'monospace', padding: '2rem', textAlign: 'center',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <h2 style={{ marginBottom: '1rem', color: '#EC4899', fontFamily: 'Space Grotesk,sans-serif' }}>
            Something went wrong
          </h2>
          <pre style={{
            background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: 12,
            fontSize: '0.75rem', maxWidth: 600, whiteSpace: 'pre-wrap', color: '#FF9F43',
            textAlign: 'left',
          }}>
            {this.state.err.message}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '1.5rem', padding: '0.75rem 2rem', borderRadius: 999,
              background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)', color: '#fff',
              border: 'none', cursor: 'pointer', fontFamily: 'Space Grotesk,sans-serif',
              fontSize: '1rem', fontWeight: 600,
            }}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Inline loading screen ──────────────────────────────────────────────────
function LoadingScreen({ onDone }) {
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let raf;
    let t0 = null;
    const dur = 1600;

    // Safety fallback — always call onDone after 4s no matter what
    const safetyTimer = setTimeout(() => onDone(), 4000);

    const run = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min(((ts - t0) / dur) * 100, 100);
      setPct(Math.round(p));
      if (p < 100) {
        raf = requestAnimationFrame(run);
      } else {
        setOut(true);
        setTimeout(() => onDone(), 450);
      }
    };
    raf = requestAnimationFrame(run);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safetyTimer);
    };
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: 'linear-gradient(135deg,#0f0824 0%,#1a0533 50%,#0d1b3e 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: '1.5rem',
      opacity: out ? 0 : 1, transition: 'opacity 0.45s ease',
      pointerEvents: out ? 'none' : 'all',
    }}>
      {/* Logo */}
      <div style={{
        width: 76, height: 76, borderRadius: '50%',
        background: 'linear-gradient(135deg,#8B5CF6,#3B82F6,#22D3EE)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2rem', fontWeight: 900, color: '#fff',
        fontFamily: 'Space Grotesk,sans-serif',
        boxShadow: '0 0 40px rgba(139,92,246,0.7)',
      }}>A</div>

      {/* Name */}
      <div style={{ textAlign: 'center' }}>
        <p style={{
          fontFamily: 'Space Grotesk,sans-serif', fontSize: '1.6rem',
          fontWeight: 700, margin: 0,
          background: 'linear-gradient(135deg,#8B5CF6,#3B82F6,#22D3EE)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>Arjun P</p>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.72rem', letterSpacing: '0.18em', marginTop: 4, fontFamily: 'sans-serif' }}>
          PORTFOLIO
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ width: 200 }}>
        <div style={{ height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${pct}%`, borderRadius: 2,
            background: 'linear-gradient(90deg,#8B5CF6,#3B82F6,#22D3EE)',
            transition: 'width 0.08s linear',
          }} />
        </div>
        <p style={{ textAlign: 'right', marginTop: 4, color: 'rgba(255,255,255,0.3)', fontSize: '0.68rem', fontFamily: 'monospace' }}>
          {pct}%
        </p>
      </div>

      {/* Animated dots */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 6, height: 6, borderRadius: '50%',
            background: ['#8B5CF6', '#3B82F6', '#22D3EE'][i],
            animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ─── App root ───────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ErrorBoundary>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      <div style={{ visibility: loaded ? 'visible' : 'hidden' }}>
        <ScrollProgress />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </ErrorBoundary>
  );
}
