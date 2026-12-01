import { useState, useRef } from 'react';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import skillsData from '../data/skills';

function SkillCard({ skill, categoryColor, categoryGradient }) {
  const ref = useScrollAnimation();
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -10;
    const rotY = ((x - cx) / cx) * 10;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateZ(0)';
    }
  };

  return (
    <div ref={ref}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1.5px solid ${categoryColor}25`,
          borderRadius: 20,
          padding: '1.75rem',
          boxShadow: `0 8px 32px ${categoryColor}18`,
          transition: 'transform 0.15s ease, box-shadow 0.3s ease',
          cursor: 'default',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow top bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: categoryGradient,
            borderRadius: '20px 20px 0 0',
          }}
        />

        {/* Icon */}
        <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{skill.icon}</div>

        {/* Name */}
        <h3
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.05rem',
            fontWeight: 700,
            color: '#1a1033',
            marginBottom: '1rem',
          }}
        >
          {skill.name}
        </h3>

        {/* Progress bar */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
            }}
          >
            <span style={{ fontSize: '0.75rem', color: '#8b7cb0', fontFamily: 'Fira Code, monospace' }}>
              Proficiency
            </span>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: categoryColor,
                fontFamily: 'Fira Code, monospace',
              }}
            >
              {skill.level}%
            </span>
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 3,
              background: 'rgba(139,92,246,0.1)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${skill.level}%`,
                background: categoryGradient,
                borderRadius: 3,
                transition: 'width 1s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: `0 0 10px ${categoryColor}60`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CategorySection({ category }) {
  const ref = useScrollAnimation({ threshold: 0.1 });
  return (
    <div ref={ref} style={{ marginBottom: '3rem' }}>
      {/* Category header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: category.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        />
        <h3
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.2rem',
            fontWeight: 700,
            color: '#1a1033',
          }}
        >
          {category.category}
        </h3>
        <div
          style={{
            flex: 1,
            height: 1,
            background: `linear-gradient(90deg, ${category.color}30, transparent)`,
          }}
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '1rem',
        }}
      >
        {category.items.map((skill) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            categoryColor={category.color}
            categoryGradient={category.gradient}
          />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: '6rem 0',
        position: 'relative',
        background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 50%, #EFF6FF 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-5%',
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'float 10s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'floatReverse 12s ease-in-out infinite',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          eyebrow="Technical Skills"
          title="What I Work With"
          subtitle="A focused set of technologies and tools I've been learning and applying."
        />

        {skillsData.map((category) => (
          <CategorySection key={category.category} category={category} />
        ))}
      </div>
    </section>
  );
}
