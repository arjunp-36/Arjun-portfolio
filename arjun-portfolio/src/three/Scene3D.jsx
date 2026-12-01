import { Component, Suspense, lazy } from 'react';

const ThreeCanvas = lazy(() => import('./ThreeCanvas'));
const FloatingObjects = lazy(() => import('./FloatingObjects'));

class S3DErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default function Scene3D({ style, className, count = 6, spread = 3 }) {
  return (
    <S3DErrorBoundary>
      <div
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}
        className={className}
      >
        <Suspense fallback={null}>
          <ThreeCanvas camera={{ position: [0, 0, 6], fov: 55 }}>
            <Suspense fallback={null}>
              <FloatingObjects count={count} spread={spread} />
            </Suspense>
          </ThreeCanvas>
        </Suspense>
      </div>
    </S3DErrorBoundary>
  );
}
