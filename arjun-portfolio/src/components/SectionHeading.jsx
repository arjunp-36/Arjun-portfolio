import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  const ref = useScrollAnimation();

  return (
    <div
      ref={ref}
      style={{
        textAlign: center ? 'center' : 'left',
        marginBottom: '3rem',
      }}
    >
      {eyebrow && (
        <span
          style={{
            display: 'inline-block',
            fontFamily: 'Fira Code, monospace',
            fontSize: '0.8rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#8B5CF6',
            background: 'rgba(139,92,246,0.1)',
            padding: '0.3rem 0.9rem',
            borderRadius: '999px',
            marginBottom: '1rem',
            border: '1px solid rgba(139,92,246,0.2)',
          }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          color: light ? '#fff' : '#1a1033',
          marginBottom: subtitle ? '1rem' : 0,
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h2>

      {/* Accent line */}
      <div
        style={{
          width: 60,
          height: 4,
          borderRadius: 2,
          background: 'linear-gradient(90deg, #8B5CF6, #3B82F6)',
          margin: center ? '0.75rem auto 0' : '0.75rem 0 0',
        }}
      />

      {subtitle && (
        <p
          style={{
            marginTop: '1.25rem',
            fontSize: '1.05rem',
            color: light ? 'rgba(255,255,255,0.7)' : '#5b4b8a',
            lineHeight: 1.7,
            maxWidth: 600,
            marginLeft: center ? 'auto' : undefined,
            marginRight: center ? 'auto' : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
