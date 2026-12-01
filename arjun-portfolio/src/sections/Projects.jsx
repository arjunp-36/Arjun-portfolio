import { useRef } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import projectsData from '../data/projects';

function ProjectCard({ project, index }) {
  const ref = useScrollAnimation({ threshold: 0.1 });
  const cardRef = useRef(null);
  const isEven = index % 2 === 0;

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -8;
    const rotY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(15px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    }
  };

  return (
    <div ref={ref}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          borderRadius: 24,
          overflow: 'hidden',
          background: '#fff',
          boxShadow: '0 10px 40px rgba(139,92,246,0.12)',
          border: '1px solid rgba(139,92,246,0.1)',
          transition: 'transform 0.15s ease, box-shadow 0.3s ease',
          cursor: 'default',
        }}
      >
        {/* Gradient header area */}
        <div
          style={{
            height: 180,
            background: project.gradient,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Decorative shapes */}
          <div
            style={{
              position: 'absolute',
              top: -30,
              right: -30,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -20,
              left: -20,
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
            }}
          />

          {/* Project type badge */}
          <div
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '999px',
              padding: '0.3rem 0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <Layers size={12} color="#fff" />
            <span style={{ color: '#fff', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.05em' }}>
              {project.type}
            </span>
          </div>

          {/* Project number */}
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '5rem',
              fontWeight: 900,
              color: 'rgba(255,255,255,0.15)',
              lineHeight: 1,
              userSelect: 'none',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: '1.75rem' }}>
          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.3rem',
              fontWeight: 800,
              color: '#1a1033',
              marginBottom: '0.75rem',
              lineHeight: 1.3,
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontSize: '0.9rem',
              color: '#5b4b8a',
              lineHeight: 1.7,
              marginBottom: '1.25rem',
            }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {project.technologies.map((tech) => (
              <span
                key={tech}
                style={{
                  display: 'inline-block',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  fontFamily: 'Fira Code, monospace',
                  background: `${project.accentColor}12`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}30`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '999px',
                  background: project.gradient,
                  color: '#fff',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  fontFamily: 'Space Grotesk, sans-serif',
                  textDecoration: 'none',
                  boxShadow: `0 6px 20px ${project.accentColor}40`,
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 10px 30px ${project.accentColor}60`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 6px 20px ${project.accentColor}40`;
                }}
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '999px',
                  background: 'transparent',
                  color: '#1a1033',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  fontFamily: 'Space Grotesk, sans-serif',
                  textDecoration: 'none',
                  border: '1.5px solid rgba(26,16,51,0.2)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = '#1a1033';
                  e.currentTarget.style.background = 'rgba(26,16,51,0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(26,16,51,0.2)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <Github size={15} /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: '6rem 0',
        position: 'relative',
        background: 'linear-gradient(180deg, #fff 0%, #F7F5FF 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          eyebrow="My Work"
          title="Featured Projects"
          subtitle="Real projects I've built — from web applications to embedded systems."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2rem',
          }}
        >
          {projectsData.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
