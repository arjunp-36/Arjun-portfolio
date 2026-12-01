import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isHovering = useRef(false);
  const isClicking = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    // Skip for reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onDown = () => {
      isClicking.current = true;
      dot.style.transform = 'translate(-50%, -50%) scale(0.6)';
      ring.style.transform = 'translate(-50%, -50%) scale(0.8)';
    };

    const onUp = () => {
      isClicking.current = false;
      dot.style.transform = isHovering.current
        ? 'translate(-50%, -50%) scale(1.5)'
        : 'translate(-50%, -50%) scale(1)';
      ring.style.transform = isHovering.current
        ? 'translate(-50%, -50%) scale(1.6)'
        : 'translate(-50%, -50%) scale(1)';
    };

    const onEnter = (e) => {
      if (e.target.closest('a, button, [data-cursor="pointer"]')) {
        isHovering.current = true;
        dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
        ring.style.transform = 'translate(-50%, -50%) scale(1.6)';
        ring.style.borderColor = '#8B5CF6';
        dot.style.background = '#8B5CF6';
      }
    };

    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-cursor="pointer"]')) {
        isHovering.current = false;
        dot.style.transform = 'translate(-50%, -50%) scale(1)';
        ring.style.transform = 'translate(-50%, -50%) scale(1)';
        ring.style.borderColor = 'rgba(59, 130, 246, 0.6)';
        dot.style.background = '#3B82F6';
      }
    };

    // Animation loop — ring follows with lag
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;

      dot.style.left  = `${pos.current.x}px`;
      dot.style.top   = `${pos.current.y}px`;
      ring.style.left = `${ringPos.current.x}px`;
      ring.style.top  = `${ringPos.current.y}px`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#3B82F6',
          pointerEvents: 'none',
          zIndex: 'var(--z-cursor)',
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.15s ease, background 0.2s ease',
          boxShadow: '0 0 10px rgba(59,130,246,0.8)',
          top: -100,
          left: -100,
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '2px solid rgba(59,130,246,0.6)',
          pointerEvents: 'none',
          zIndex: 'var(--z-cursor)',
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1), border-color 0.2s ease, width 0.3s, height 0.3s',
          boxShadow: '0 0 20px rgba(59,130,246,0.2)',
          top: -100,
          left: -100,
        }}
      />
    </>
  );
}
