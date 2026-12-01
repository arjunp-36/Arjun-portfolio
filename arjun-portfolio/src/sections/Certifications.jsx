import { Award, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import certificationsData from '../data/certifications';

function CertCard({ cert }) {
  const ref = useScrollAnimation({ threshold: 0.15 });
  const cardRef = { current: null };

  return (
    <div ref={ref}>
      <div
        ref={(el) => { cardRef.current = el; }}
        style={{
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.5)',
          borderRadius: 24,
          overflow: 'hidden',
          boxShadow: '0 10px 40px rgba(139,92,246,0.1)',
          transition: 'transform 0.35s ease, box-shadow 0.35s ease',
          maxWidth: 540,
          margin: '0 auto',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = '0 20px 60px rgba(139,92,246,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(139,92,246,0.1)';
        }}
      >
        {/* Gradient header */}
        <div
          style={{
            height: 120,
            background: cert.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -30,
              right: -30,
              width: 140,
              height: 140,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -20,
              left: -20,
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
            }}
          />

          <div style={{ position: 'relative', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.3rem' }}>{cert.icon}</div>
            <span
              style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '999px',
                padding: '0.25rem 0.75rem',
                color: '#fff',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Certificate
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '1.75rem' }}>
          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.2rem',
              fontWeight: 800,
              color: '#1a1033',
              marginBottom: '0.5rem',
              lineHeight: 1.3,
            }}
          >
            {cert.title}
          </h3>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <Award size={16} color={cert.accentColor} />
            <span
              style={{
                fontSize: '0.9rem',
                fontWeight: 600,
                color: cert.accentColor,
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              {cert.issuer}
            </span>
            <span style={{ color: 'rgba(139,92,246,0.3)', fontSize: '0.8rem' }}>·</span>
            <span style={{ fontSize: '0.82rem', color: '#8b7cb0' }}>{cert.date}</span>
          </div>

          {/* Skills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {cert.skills.map((s) => (
              <span
                key={s}
                style={{
                  display: 'inline-block',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  background: `${cert.accentColor}12`,
                  color: cert.accentColor,
                  border: `1px solid ${cert.accentColor}25`,
                }}
              >
                {s}
              </span>
            ))}
          </div>

          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.6rem 1.2rem',
                borderRadius: '999px',
                background: cert.gradient,
                color: '#fff',
                fontSize: '0.85rem',
                fontWeight: 600,
                fontFamily: 'Space Grotesk, sans-serif',
                textDecoration: 'none',
                boxShadow: `0 6px 20px ${cert.accentColor}40`,
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 10px 30px ${cert.accentColor}60`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 6px 20px ${cert.accentColor}40`;
              }}
            >
              <ExternalLink size={14} /> View Credential
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      style={{
        padding: '6rem 0',
        position: 'relative',
        background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDFA 50%, #FFF7ED 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-5%',
          right: '-5%',
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'float 11s ease-in-out infinite',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials Earned"
          subtitle="Courses and certifications I've completed to broaden my knowledge."
          center
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: 700,
            margin: '0 auto',
          }}
        >
          {certificationsData.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
