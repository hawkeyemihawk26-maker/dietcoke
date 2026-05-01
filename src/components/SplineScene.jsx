import { Suspense, Component } from 'react'
import Spline from '@splinetool/react-spline'

// React Error Boundary to catch Spline runtime errors
class SplineErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.warn('[SplineScene] Caught error:', error.message)
  }

  render() {
    if (this.state.hasError) {
      return <SplineFallback />
    }
    return this.props.children
  }
}

function SplineFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        {/* Animated bubbles as fallback visual */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-red-600/20 border border-red-600/30 animate-ping"
            style={{
              width: `${30 + i * 15}px`,
              height: `${30 + i * 15}px`,
              top: `${Math.sin(i * 0.8) * 80}px`,
              left: `${Math.cos(i * 0.8) * 80}px`,
              animationDelay: `${i * 0.15}s`,
              animationDuration: `${1.5 + i * 0.2}s`,
            }}
          />
        ))}
        <div className="relative z-10 w-20 h-20 rounded-full bg-red-600/10 border border-red-600/30" />
      </div>
    </div>
  )
}

export function SplineScene() {
  return (
    <div className="w-full h-full">
      <SplineErrorBoundary>
        <Suspense fallback={<SplineFallback />}>
          {/* Official Spline Robot demo scene - known to work */}
          <Spline
            scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
          />
        </Suspense>
      </SplineErrorBoundary>
    </div>
  )
}
