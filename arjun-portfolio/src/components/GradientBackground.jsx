export default function GradientBackground({ variant = 'default', style }) {
  const variants = {
    default: {
      background: 'linear-gradient(135deg, #F7F5FF 0%, #EEF2FF 50%, #F0FDFA 100%)',
    },
    hero: {
      background: 'linear-gradient(135deg, #0f0824 0%, #1a0533 40%, #0d1b3e 70%, #0a2240 100%)',
    },
    purple: {
      background: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)',
    },
    blue: {
      background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    },
    dark: {
      background: 'linear-gradient(135deg, #0f0824 0%, #1a0533 100%)',
    },
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        ...variants[variant],
        ...style,
      }}
    />
  );
}
