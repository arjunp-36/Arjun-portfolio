import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Scene3D from '../three/Scene3D';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import personal from '../data/personal';

function ContactCard({ icon, title, value, href, gradient, accentColor }) {
  const ref = useScrollAnimation();
  return (
    <div ref={ref}>
      <a
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel="noopener noreferrer"
        style={{
          display: 'block',
          textDecoration: 'none',
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 20,
          padding: '1.75rem',
          transition: 'transform 0.3s ease, background 0.3s ease, border-color 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-6px)';
          e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
          e.currentTarget.style.borderColor = `${accentColor}60`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            marginBottom: '1rem',
            boxShadow: `0 8px 24px ${accentColor}40`,
          }}
        >
          {icon}
        </div>
        <p
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.35rem',
          }}
        >
          {title}
        </p>
        <p
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1rem',
            fontWeight: 600,
            color: '#fff',
            wordBreak: 'break-word',
          }}
        >
          {value}
        </p>
      </a>
    </div>
  );
}

export default function Contact() {
  const ctaRef = useScrollAnimation({ threshold: 0.2 });

  const contactCards = [];

  if (personal.email) {
    contactCards.push({
      icon: <Mail size={22} />,
      title: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      gradient: 'linear-gradient(135deg, #EC4899, #FF6B6B)',
      accentColor: '#EC4899',
    });
  }
  if (personal.github && personal.github !== 'https://github.com/') {
    contactCards.push({
      icon: <Github size={22} />,
      title: 'GitHub',
      value: personal.github.replace('https://', ''),
      href: personal.github,
      gradient: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
      accentColor: '#8B5CF6',
    });
  }
  if (personal.linkedin && personal.linkedin !== 'https://linkedin.com/in/') {
    contactCards.push({
      icon: <Linkedin size={22} />,
      title: 'LinkedIn',
      value: personal.linkedin.replace('https://linkedin.com/in/', ''),
      href: personal.linkedin,
      gradient: 'linear-gradient(135deg, #3B82F6, #22D3EE)',
      accentColor: '#3B82F6',
    });
  }

  return (
    <section
      id="contact"
      style={{
        padding: '6rem 0',
        position: 'relative',
        background: 'linear-gradient(135deg, #0f0824 0%, #1a0533 50%, #0d1b3e 100%)',
        overflow: 'hidden',
      }}
    >
      {/* 3D floating objects */}
      <div
        className="three-canvas-mobile-hide"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <Scene3D count={6} spread={5} />
      </div>

      {/* Glow effects */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <span style={{ color: '#fff' }}>
              Let's Build Something{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Amazing
              </span>
            </span>
          }
          subtitle={
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>
              I'm always open to discussing projects, collaborations, or opportunities. Reach out through any of these channels.
            </span>
          }
          light
        />

        {/* Contact cards */}
        {contactCards.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.25rem',
              maxWidth: 900,
              margin: '0 auto',
            }}
          >
            {contactCards.map((card) => (
              <ContactCard key={card.title} {...card} />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '2rem',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.1)',
              maxWidth: 600,
              margin: '0 auto',
            }}
          >
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>
              Contact links coming soon.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.35)' }}>
              Add your email, GitHub and LinkedIn URLs in <code style={{ fontFamily: 'Fira Code, monospace', color: '#C4B5FD' }}>src/data/personal.js</code>
            </p>
          </div>
        )}

        {/* Big CTA */}
        <div ref={ctaRef} style={{ textAlign: 'center', marginTop: '4rem' }}>
          <a
            href={personal.email ? `mailto:${personal.email}` : '#contact'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1.1rem 2.5rem',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #8B5CF6, #3B82F6, #22D3EE)',
              backgroundSize: '200% 200%',
              color: '#fff',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.05rem',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 10px 40px rgba(139,92,246,0.5)',
              transition: 'all 0.35s ease',
              animation: 'gradientShift 5s ease infinite, glowPulse 3s ease-in-out infinite',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)';
              e.currentTarget.style.boxShadow = '0 16px 50px rgba(139,92,246,0.7)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(139,92,246,0.5)';
            }}
          >
            <Send size={20} /> Say Hello
          </a>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginTop: '1.5rem',
              color: 'rgba(255,255,255,0.35)',
              fontSize: '0.85rem',
            }}
          >
            <MapPin size={14} />
            {personal.location}
          </div>
        </div>
      </div>
    </section>
  );
}
