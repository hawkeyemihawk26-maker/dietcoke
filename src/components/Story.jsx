import { useEffect, useRef, Suspense } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FlavorBurstScene } from './FlavorBurstScene'

gsap.registerPlugin(ScrollTrigger)

export function Story() {
  const container = useRef()

  useEffect(() => {
    if (!container.current) return

    const ctx = gsap.context(() => {
      const sections = container.current.querySelectorAll('.story-section')

      sections.forEach((section, i) => {
        const title = section.querySelector('.story-title')
        const text = section.querySelector('.story-text')
        const extras = section.querySelectorAll('.story-extra')

        if (title) {
          gsap.fromTo(title,
            { opacity: 0, x: i % 2 === 0 ? -80 : 80, filter: 'blur(15px)' },
            {
              opacity: 1, x: 0, filter: 'blur(0px)',
              duration: 1.4, ease: 'power4.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        if (text) {
          gsap.fromTo(text,
            { opacity: 0, y: 40 },
            {
              opacity: 1, y: 0,
              duration: 1.2, ease: 'power3.out', delay: 0.15,
              scrollTrigger: {
                trigger: section,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        extras.forEach((el, j) => {
          gsap.fromTo(el,
            { opacity: 0, y: 25 },
            {
              opacity: 1, y: 0,
              duration: 0.9, ease: 'power3.out', delay: 0.25 + j * 0.08,
              scrollTrigger: {
                trigger: section,
                start: 'top 65%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        })
      })
    }, container.current)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={container} className="relative z-10">

      {/* ═══════════════════════════════════════════════════
          SECTION 1 — HERO
          The can floats center behind this text.
          ═══════════════════════════════════════════════════ */}
      <section className="story-section h-screen flex items-center justify-center pointer-events-none relative">
        {/* Soft vignette around edges — center stays transparent for can */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.7)_100%)]" />

        <div className="text-center px-6 relative z-10">
          <h1 className="story-title text-[clamp(5rem,20vw,18rem)] font-black uppercase tracking-[-0.05em] leading-[0.8] mb-8 select-none">
            <span className="block text-white/90 drop-shadow-[0_0_80px_rgba(255,255,255,0.08)]">DIET</span>
            <span className="block text-red-600 drop-shadow-[0_0_100px_rgba(238,27,46,0.25)]">COKE</span>
          </h1>
          <div className="story-text flex items-center justify-center gap-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/15" />
            <p className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-white/35 uppercase">
              It's Not Just a Drink — It's a Statement
            </p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/15" />
          </div>
          <p className="story-extra mt-10 text-[9px] tracking-[0.4em] uppercase text-white/15 font-bold">
            ↓ Scroll to explore
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 2 — ORIGIN
          Can moves to the right side → text is on the left.
          ═══════════════════════════════════════════════════ */}
      <section className="story-section h-screen flex items-center px-8 md:px-24 lg:px-40 relative">
        {/* Left side fade to make text readable over 3D */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <div className="max-w-lg relative z-10">
          <p className="story-extra text-[9px] font-bold tracking-[0.5em] text-red-600/70 uppercase mb-6">
            Chapter 01 — The Beginning
          </p>
          <h2 className="story-title text-[clamp(3.5rem,9vw,8rem)] font-black italic tracking-[-0.04em] text-white leading-[0.85] mb-10">
            THE<br />
            <span className="text-red-600">ORIGIN</span>
          </h2>
          <p className="story-text text-base md:text-lg text-white/45 leading-[1.8] font-light max-w-sm">
            Born in 1982. A cultural phenomenon that redefined refreshment.
            Diet Coke isn't just a choice — it's a lifestyle, a declaration of
            bold individuality and unapologetic taste.
          </p>
          <div className="story-extra mt-14 flex gap-14">
            <div className="flex flex-col gap-1">
              <span className="text-5xl font-black italic text-red-600 leading-none">1982</span>
              <span className="text-[9px] font-bold tracking-[0.3em] text-white/25 uppercase">Established</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-5xl font-black italic text-white/90 leading-none">0%</span>
              <span className="text-[9px] font-bold tracking-[0.3em] text-white/25 uppercase">Compromise</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-5xl font-black italic text-white/90 leading-none">∞</span>
              <span className="text-[9px] font-bold tracking-[0.3em] text-white/25 uppercase">Attitude</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 3 — FLAVOR BURST
          Can swings to the left → text on right.
          Particle fizz scene plays behind.
          ═══════════════════════════════════════════════════ */}
      <section className="story-section h-screen relative flex items-center justify-end px-8 md:px-24 lg:px-40 overflow-hidden">
        {/* 3D bubble/fizz particles */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <FlavorBurstScene />
          </Suspense>
        </div>

        {/* Right-side gradient for text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-l from-black/85 via-black/30 to-transparent pointer-events-none" />

        <div className="max-w-md relative z-10 pointer-events-none text-right">
          <p className="story-extra text-[9px] font-bold tracking-[0.5em] text-red-600/70 uppercase mb-6">
            Chapter 02 — The Sensation
          </p>
          <h2 className="story-title text-[clamp(3.5rem,9vw,8rem)] font-black uppercase tracking-[-0.04em] leading-[0.85] mb-8 text-right">
            <span className="text-stroke block">FLAVOR</span>
            <span className="text-red-600 block">BURST</span>
          </h2>
          <p className="story-text text-base md:text-lg text-white/55 leading-[1.8] font-light">
            Every bubble, a symphony of crispness. Every sip, an experience crafted
            to excite your senses and elevate the ordinary into extraordinary.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 4 — STYLE MEETS TASTE
          Can rises to center → text centered around it.
          ═══════════════════════════════════════════════════ */}
      <section className="story-section h-screen flex items-center justify-center px-8 relative">
        {/* Subtle darken edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />

        {/* Ghost watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span className="text-[25vw] font-black text-white/[0.015] uppercase whitespace-nowrap tracking-[-0.05em]">
            ICONIC
          </span>
        </div>

        <div className="text-center max-w-2xl relative z-10">
          <p className="story-extra text-[9px] font-bold tracking-[0.5em] text-red-600/70 uppercase mb-8">
            Chapter 03 — The Icon
          </p>
          <h2 className="story-title text-[clamp(3.5rem,11vw,10rem)] font-black uppercase tracking-[-0.04em] leading-[0.82] mb-10">
            <span className="text-white/90 block">STYLE</span>
            <span className="text-stroke block">MEETS</span>
            <span className="text-red-600 block italic">TASTE</span>
          </h2>
          <p className="story-text text-base md:text-lg text-white/45 leading-[1.8] font-light max-w-md mx-auto">
            From the runways of Paris to the streets of New York, Diet Coke
            has been more than a drink — it's been a fashion accessory for
            four decades of fearless self-expression.
          </p>
          <div className="story-extra mt-12 flex justify-center gap-10 text-[10px] font-bold tracking-[0.3em] uppercase text-white/20">
            <span className="hover:text-red-600 transition-colors duration-300 cursor-default">Silver Edition</span>
            <span className="text-white/10">·</span>
            <span className="hover:text-red-600 transition-colors duration-300 cursor-default">Red Series</span>
            <span className="text-white/10">·</span>
            <span className="hover:text-red-600 transition-colors duration-300 cursor-default">Noir Collection</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 5 — CTA
          Can zooms in close → dramatic finale.
          ═══════════════════════════════════════════════════ */}
      <section className="story-section h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_100%)]" />

        {/* Ghost text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span className="text-[22vw] font-black text-white/[0.02] uppercase whitespace-nowrap tracking-[-0.05em]">
            DIET COKE
          </span>
        </div>

        <div className="relative z-10 text-center">
          <h2 className="story-title text-[clamp(3.5rem,9vw,8rem)] font-black uppercase tracking-[-0.04em] mb-6 leading-[0.9]">
            LIVE YOUR<br />
            <span className="text-red-600 italic">BEST LIFE.</span>
          </h2>
          <p className="story-text text-white/35 text-sm tracking-[0.4em] uppercase mb-14 font-bold">
            Zero Sugar · Full Character · Since 1982
          </p>

          <button className="story-extra group relative px-16 py-6 bg-red-600 text-white font-black italic text-xl tracking-[0.15em] overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto">
            <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
              TASTE THE MAGIC
            </span>
            <div className="absolute inset-0 bg-white -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </button>

          <p className="story-extra mt-10 text-[8px] tracking-[0.5em] uppercase text-white/10 font-bold">
            Available Everywhere
          </p>
        </div>
      </section>

      {/* Footer spacer */}
      <div className="h-[10vh]" />
    </div>
  )
}
