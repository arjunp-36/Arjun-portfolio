import SectionHeading from '../components/SectionHeading';
import Scene3D from '../three/Scene3D';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import personal from '../data/personal';
import { Code2, GraduationCap, Lightbulb, Heart } from 'lucide-react';

const highlights = [
  {
    icon: <Code2 size={22} />,
    title: 'Developer',
    desc: 'Passionate about writing clean, efficient code and building functional web experiences.',
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
  },
  {
    icon: <GraduationCap size={22} />,
    title: 'Student',
    desc: 'Pursuing B.E. in Computer Science & Engineering at PESITM Shivamogga under VTU.',
    color: '#22D3EE',
    gradient: 'linear-gradient(135deg, #3B82F6, #22D3EE)',
  },
  {
    icon: <Lightbulb size={22} />,
    title: 'Problem Solver',
    desc: 'I enjoy breaking down complex problems and crafting thoughtful technical solutions.',
    color: '#FACC15',
    gradient: 'linear-gradient(135deg, #FACC15, #FF9F43)',
  },
  {
    icon: <Heart size={22} />,
    title: 'Creator',
    desc: 'From community portals to embedded systems — I love building things that matter.',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899, #FF6B6B)',
  },
];

function HighlightCard({ item, delay }) {
  const ref = useScrollAnimation();
  return (
    <div
      ref={ref}
      style={{
        background: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.5)',
        borderRadius: 20,
        padding: '1.75rem',
        boxShadow: '0 8px 32px rgba(139,92,246,0.1)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s',
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = '0 20px 50px rgba(139,92,246,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(139,92,246,0.1)';
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: item.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          marginBottom: '1rem',
          boxShadow: `0 8px 20px ${item.color}40`,
        }}
      >
        {item.icon}
      </div>
      <h3
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '1.1rem',
          fontWeight: 700,
          color: '#1a1033',
          marginBottom: '0.5rem',
        }}
      >
        {item.title}
      </h3>
      <p style={{ fontSize: '0.9rem', color: '#5b4b8a', lineHeight: 1.65 }}>{item.desc}</p>
    </div>
  );
}

export default function About() {
  const textRef = useScrollAnimation({ threshold: 0.1 });

  return (
    <section
      id="about"
      style={{
        padding: '6rem 0',
        position: 'relative',
        background: 'linear-gradient(135deg, #F7F5FF 0%, #EEF2FF 50%, #F0FDFA 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle 3D decoration */}
      <div
        className="three-canvas-mobile-hide"
        style={{ position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none' }}
      >
        <Scene3D count={5} spread={4} />
      </div>

      {/* Background blobs */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -100,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <SectionHeading
          eyebrow="About Me"
          title="Who I Am"
          subtitle={personal.bio}
        />

        {/* Main two-column content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'start',
            marginBottom: '3rem',
          }}
          className="about-grid"
        >
          {/* Text block */}
          <div ref={textRef}>
            <p
              style={{
                fontSize: '1rem',
                color: '#5b4b8a',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
              }}
            >
              {personal.bioExtended}
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              {[
                { label: 'Location', value: personal.location, icon: '📍' },
                { label: 'Status', value: 'Open to opportunities', icon: '✅' },
                { label: 'Interests', value: 'Web Dev, AI, Embedded Systems', icon: '💡' },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    background: 'rgba(139,92,246,0.06)',
                    borderRadius: 12,
                    border: '1px solid rgba(139,92,246,0.12)',
                  }}
                >
                  <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                  <span
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: '#8B5CF6',
                      minWidth: 70,
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: '#1a1033' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { value: '8.3', label: 'CGPA', sub: 'Out of 10', color: '#8B5CF6' },
              { value: '2+', label: 'Projects', sub: 'Completed', color: '#3B82F6' },
              { value: '1', label: 'Certification', sub: 'Earned', color: '#22D3EE' },
              { value: '2029', label: 'Graduation', sub: 'Expected', color: '#34D399' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="reveal"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '1.25rem 1.5rem',
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.5)',
                  borderRadius: 16,
                  boxShadow: '0 4px 20px rgba(139,92,246,0.08)',
                  transition: 'transform 0.3s ease',
                  animationDelay: `${i * 100}ms`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(6px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 14,
                    background: `${stat.color}18`,
                    border: `2px solid ${stat.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontWeight: 800,
                      fontSize: '1.3rem',
                      color: stat.color,
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      color: '#1a1033',
                      lineHeight: 1.3,
                    }}
                  >
                    {stat.label}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#8b7cb0' }}>{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {highlights.map((item, i) => (
            <HighlightCard key={item.title} item={item} delay={i * 100} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
