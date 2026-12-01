import { Canvas } from '@react-three/fiber';
import { Suspense, Component } from 'react';

// Error boundary — if WebGL fails the rest of the page still renders
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null; // silently hide 3D on error
    return this.props.children;
  }
}

export default function ThreeCanvas({ children, style, className, camera, gl }) {
  return (
    <CanvasErrorBoundary>
      <Canvas
        style={{ position: 'absolute', inset: 0, ...style }}
        className={className}
        camera={camera || { position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'default', ...gl }}
        dpr={[1, 1.5]}
        frameloop="always"
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
