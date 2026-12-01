import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import educationData from '../data/education';

function EducationCard({ edu }) {
  const ref = useScrollAnimation({ threshold: 0.15 });

  return (
    <div ref={ref}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '2rem',
          alignItems: 'start',
        }}
        className="edu-card-grid"
      >
        {/* Timeline column */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '0.4rem' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: edu.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(139,92,246,0.4)',
              flexShrink: 0,
            }}
          >
            <GraduationCap size={26} color="#fff" />
          </div>
          <div
            style={{
              width: 2,
              flex: 1,
              minHeight: 60,
              background: 'linear-gradient(180deg, rgba(139,92,246,0.4) 0%, transparent 100%)',
              marginTop: '0.5rem',
            }}
          />
        </div>

        {/* Content card */}
        <div
          style={{
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(139,92,246,0.15)',
            borderRadius: 24,
            padding: '2rem',
            boxShadow: '0 10px 40px rgba(139,92,246,0.1)',
            position: 'relative',
            overflow: 'hidden',
            transition: 'transform 0.35s ease, box-shadow 0.35s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 20px 50px rgba(139,92,246,0.18)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 40px rgba(139,92,246,0.1)';
          }}
        >
          {/* Gradient bar */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: edu.gradient,
              borderRadius: '24px 24px 0 0',
            }}
          />

          {/* Status badge */}
          <div
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              background: 'rgba(52,211,153,0.15)',
              border: '1px solid rgba(52,211,153,0.3)',
              borderRadius: '999px',
              padding: '0.3rem 0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#34D399',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                color: '#059669',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              {edu.status}
            </span>
          </div>

          {/* Degree */}
          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.25rem',
              fontWeight: 800,
              color: '#1a1033',
              marginBottom: '0.5rem',
              paddingRight: '5rem',
              lineHeight: 1.3,
            }}
          >
            {edu.degree}
          </h3>

          {/* Institution */}
          <p
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.05rem',
              fontWeight: 600,
              color: '#8B5CF6',
              marginBottom: '0.3rem',
            }}
          >
            {edu.institution}
          </p>

          <p style={{ fontSize: '0.88rem', color: '#8b7cb0', marginBottom: '1.25rem' }}>
            {edu.university}
          </p>

          {/* Meta info */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={14} color="#8B5CF6" />
              <span style={{ fontSize: '0.85rem', color: '#5b4b8a' }}>{edu.location}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={14} color="#3B82F6" />
              <span style={{ fontSize: '0.85rem', color: '#5b4b8a' }}>
                {edu.startYear} – {edu.endYear}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Award size={14} color="#FACC15" />
              <span style={{ fontSize: '0.85rem', color: '#5b4b8a', fontWeight: 600 }}>
                CGPA: {edu.cgpa}
              </span>
            </div>
          </div>

          {/* CGPA Visual bar */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.4rem',
              }}
            >
              <span style={{ fontSize: '0.78rem', color: '#8b7cb0', fontFamily: 'Fira Code, monospace' }}>
                Academic Performance
              </span>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#8B5CF6', fontFamily: 'Fira Code, monospace' }}>
                {edu.cgpa}
              </span>
            </div>
            <div
              style={{
                height: 8,
                borderRadius: 4,
                background: 'rgba(139,92,246,0.1)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: '83%',
                  background: edu.gradient,
                  borderRadius: 4,
                  boxShadow: '0 0 10px rgba(139,92,246,0.4)',
                }}
              />
            </div>
          </div>

          {/* Highlights */}
          {edu.highlights && (
            <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {edu.highlights.map((h) => (
                <span
                  key={h}
                  style={{
                    display: 'inline-block',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    background: 'rgba(139,92,246,0.08)',
                    color: '#6d4fc9',
                    border: '1px solid rgba(139,92,246,0.15)',
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      style={{
        padding: '6rem 0',
        position: 'relative',
        background: 'linear-gradient(135deg, #F7F5FF 0%, #EEF2FF 50%, #F5F3FF 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'float 14s ease-in-out infinite',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          eyebrow="Education"
          title="Academic Journey"
          subtitle="Building a strong foundation in computer science and engineering."
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {educationData.map((edu) => (
            <EducationCard key={edu.id} edu={edu} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .edu-card-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
