import { useRef, useEffect, Component, Suspense, lazy } from 'react';
import { Github, Linkedin, Download, Eye, ArrowDown } from 'lucide-react';
import personal from '../data/personal';
import '../styles/animations.css';

// Lazy-load the heavy Three.js canvas so it never blocks React rendering
const ThreeCanvas = lazy(() => import('../three/ThreeCanvas'));
const HeroScene = lazy(() => import('../three/HeroScene'));

// Error boundary that silently drops 3D if WebGL fails
class ThreeErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function HeroThreeD({ mouseNorm }) {
  return (
    <ThreeErrorBoundary>
      <Suspense fallback={null}>
        <ThreeCanvas camera={{ position: [0, 0, 6], fov: 60 }}>
          <Suspense fallback={null}>
            <HeroScene mouseNorm={mouseNorm} />
          </Suspense>
        </ThreeCanvas>
      </Suspense>
    </ThreeErrorBoundary>
  );
}

export default function Hero() {
  const mouseNorm = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouseNorm.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollToAbout = () =>
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg,#0f0824 0%,#1a0533 40%,#0d1b3e 70%,#0a2240 100%)',
      }}
    >
      {/* 3D Canvas — isolated, never blocks render */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <HeroThreeD mouseNorm={mouseNorm} />
      </div>

      {/* Radial glow overlays */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
        background: 'radial-gradient(ellipse at 20% 50%,rgba(139,92,246,0.18) 0%,transparent 60%), radial-gradient(ellipse at 80% 20%,rgba(59,130,246,0.12) 0%,transparent 60%)',
      }} />

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'center' }}>

          {/* ── Left ── */}
          <div>
            {/* Badge */}
            <div className="animate-fadeInDown" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)',
              borderRadius: 999, padding: '0.4rem 1rem', marginBottom: '1.5rem',
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', background: '#34D399',
                boxShadow: '0 0 8px #34D399', animation: 'pulse 2s ease-in-out infinite', display: 'inline-block',
              }} />
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.82rem', fontFamily: 'Fira Code,monospace', letterSpacing: '0.08em' }}>
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="animate-fadeInUp delay-100" style={{
              fontFamily: 'Space Grotesk,sans-serif',
              fontSize: 'clamp(2.8rem,7vw,5.5rem)',
              fontWeight: 900, lineHeight: 1.05, marginBottom: '0.5rem', letterSpacing: '-0.03em',
            }}>
              <span style={{ color: '#fff' }}>Hi, I'm </span>
              <span style={{
                background: 'linear-gradient(135deg,#8B5CF6,#3B82F6,#22D3EE)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                animation: 'gradientShift 4s ease infinite',
              }}>Arjun</span>
            </h1>

            {/* Subtitle */}
            <h2 className="animate-fadeInUp delay-200" style={{
              fontFamily: 'Space Grotesk,sans-serif',
              fontSize: 'clamp(1rem,2.5vw,1.5rem)',
              fontWeight: 500, color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem',
            }}>
              Computer Science Engineer
            </h2>

            {/* Tagline */}
            <p className="animate-fadeInUp delay-300" style={{
              fontSize: '1.05rem', color: 'rgba(255,255,255,0.5)',
              maxWidth: 480, lineHeight: 1.75, marginBottom: '2.5rem',
            }}>
              {personal.tagline}
            </p>

            {/* CTA buttons */}
            <div className="animate-fadeInUp delay-400" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.85rem 1.75rem', borderRadius: 999,
                  background: 'linear-gradient(135deg,#8B5CF6,#3B82F6)',
                  color: '#fff', fontFamily: 'Space Grotesk,sans-serif',
                  fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
                  boxShadow: '0 8px 30px rgba(139,92,246,0.5)', transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(139,92,246,0.7)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(139,92,246,0.5)'; }}
              >
                <Eye size={18} /> View Resume
              </a>
              <a
                href={personal.resume}
                download={personal.resumeFilename}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.85rem 1.75rem', borderRadius: 999,
                  background: 'rgba(255,255,255,0.08)', color: '#fff',
                  border: '1.5px solid rgba(255,255,255,0.25)',
                  fontFamily: 'Space Grotesk,sans-serif', fontWeight: 600,
                  fontSize: '0.95rem', textDecoration: 'none',
                  backdropFilter: 'blur(10px)', transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
              >
                <Download size={18} /> Download CV
              </a>
            </div>

            {/* Social links */}
            <div className="animate-fadeInUp delay-500" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>Find me on</span>
              {[
                { href: personal.github, label: 'GitHub', icon: <Github size={18} />, hoverBg: 'rgba(139,92,246,0.3)' },
                { href: personal.linkedin, label: 'LinkedIn', icon: <Linkedin size={18} />, hoverBg: 'rgba(59,130,246,0.3)' },
              ].filter(s => s.href && !s.href.endsWith('/')).map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: 42, height: 42, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = s.hoverBg; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = 'none'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: profile photo ── */}
          <div className="hero-photo animate-scaleIn" style={{ position: 'relative', flexShrink: 0 }}>
            {/* Spinning ring */}
            <div style={{
              position: 'absolute', inset: -6, borderRadius: '50%',
              background: 'linear-gradient(135deg,#8B5CF6,#3B82F6,#22D3EE,#EC4899,#8B5CF6)',
              backgroundSize: '300% 300%',
              animation: 'borderRotate 3s linear infinite, gradientShift 4s ease infinite',
            }} />
            <div style={{
              position: 'absolute', inset: -2, borderRadius: '50%',
              background: 'linear-gradient(135deg,#0f0824,#1a0533)',
            }} />

            {/* Photo */}
            <div style={{
              position: 'relative',
              width: 'clamp(220px,25vw,320px)', height: 'clamp(220px,25vw,320px)',
              borderRadius: '50%', overflow: 'hidden',
              border: '3px solid rgba(139,92,246,0.4)',
              boxShadow: '0 20px 60px rgba(139,92,246,0.4),0 0 100px rgba(59,130,246,0.2)',
              transition: 'transform 0.4s ease,box-shadow 0.4s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 30px 80px rgba(139,92,246,0.6)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(139,92,246,0.4)'; }}
            >
              <img
                src="/images/profile.jpg"
                alt="Arjun P"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={e => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.style.background = 'linear-gradient(135deg,#8B5CF6,#3B82F6,#22D3EE)';
                  e.currentTarget.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:Space Grotesk,sans-serif;font-size:5rem;font-weight:900;color:rgba(255,255,255,0.9)">A</div>';
                }}
              />
            </div>

            {/* Badge */}
            <div className="animate-float" style={{
              position: 'absolute', bottom: -10, right: -10,
              background: 'rgba(26,16,51,0.9)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(139,92,246,0.3)', borderRadius: 16,
              padding: '0.6rem 1rem', display: 'flex', alignItems: 'center',
              gap: '0.5rem', whiteSpace: 'nowrap',
            }}>
              <span style={{ fontSize: '1.1rem' }}>🎓</span>
              <div>
                <p style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 700, lineHeight: 1.2 }}>CSE Student</p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem' }}>VTU · Batch 2029</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToAbout}
          aria-label="Scroll down"
          style={{
            position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
            background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)',
            fontSize: '0.7rem', letterSpacing: '0.1em', fontFamily: 'Fira Code,monospace',
            animation: 'fadeInUp 1s 1.5s both', cursor: 'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
        >
          SCROLL
          <ArrowDown size={16} style={{ animation: 'float 2s ease-in-out infinite' }} />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
          .hero-photo { order: -1; display: flex; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
