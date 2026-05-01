import React, { useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Experience } from './components/Experience'
import { Overlay } from './components/Overlay'
import { Story } from './components/Story'
import { Cursor } from './components/Cursor'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothTouch: false,
      touchMultiplier: 2,
    })

    // This is the KEY connection: pipe Lenis scroll events into ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP's ticker for perfectly synced animation frames
    const tickerCallback = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative bg-black min-h-screen text-white">
      {/* 3D Canvas — FIXED behind everything, always visible */}
      <div className="fixed inset-0 z-0">
        <Suspense
          fallback={
            <div className="w-full h-full bg-black flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-1 h-20 bg-red-600 animate-pulse rounded-full" />
                <p className="text-[10px] tracking-[0.5em] uppercase text-white/20 font-bold">Loading</p>
              </div>
            </div>
          }
        >
          <Canvas
            shadows={false}
            camera={{ position: [0, 0, 6], fov: 45 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          >
            <Experience />
          </Canvas>
        </Suspense>
      </div>

      {/* Custom Cursor */}
      <Cursor />

      {/* UI Overlay (nav, logo, progress — always on top) */}
      <Overlay />

      {/* Story Sections — scrollable content with transparent backgrounds
          so the 3D can is visible behind every section */}
      <Story />
    </div>
  )
}

export default App
