import { Suspense, useEffect, useState } from 'react'
import HeroBlob from '../three/HeroBlob'
import SplitWords from './SplitWords'
import Magnetic from './Magnetic'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setLoaded(true), 60)
    return () => clearTimeout(id)
  }, [])

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroBlob />
        </Suspense>
        {/* gradient overscreen for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-transparent to-void pointer-events-none" />
      </div>

      {/* Top meta line */}
      <div className="relative z-10 px-6 sm:px-10 pt-28 sm:pt-32">
        <div className={`flex items-center gap-3 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
          <span className="block w-8 h-px bg-glow" />
          <span className="mono text-[11px] tracking-widest3 text-mist">EST. 2019 — CHERNIHIV / WORLDWIDE</span>
        </div>
      </div>

      {/* Center column with display text */}
      <div className="relative z-10 px-6 sm:px-10 mt-12 sm:mt-20 pb-40">
        <h1 className="display text-bone text-[16vw] sm:text-[13vw] md:text-[11vw] leading-[0.86]">
          <span className="block">
            <SplitWords text="we build" stagger={90} />
          </span>
          <span className="block">
            <span className="display-italic text-glow">
              <SplitWords text="living" delay={250} stagger={90} />
            </span>{' '}
            <SplitWords text="webs" delay={500} stagger={90} />
          </span>
          <span className="block text-mist/70">
            <SplitWords text="that breathe." delay={700} stagger={90} />
          </span>
        </h1>

        <div className="mt-12 sm:mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p className={`max-w-md text-mist text-[15px] leading-relaxed transition-all duration-1000 delay-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
            AETHER is a small, intentional studio crafting digital experiences with weight, atmosphere, and a pulse —
            <span className="text-bone"> sites you feel before you read</span>.
          </p>

          <Magnetic strength={0.4}>
            <a
              href="#work"
              data-cursor="hover"
              className="group inline-flex items-center gap-4 mono text-[11px] tracking-widest2 text-bone"
            >
              <span className="relative flex w-14 h-14 items-center justify-center rounded-full border border-bone/30 transition-colors group-hover:border-glow">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="rotate-90 origin-center"/>
                </svg>
              </span>
              <span>SEE THE WORK</span>
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Bottom-left status indicator */}
      <div className="absolute bottom-8 left-6 sm:left-10 z-10 flex items-center gap-3 mono text-[10px] tracking-widest3 text-smoke">
        <span className="block w-2 h-2 rounded-full bg-glow breathe" />
        <span>STUDIO STATUS — TAKING ON 2 PROJECTS / Q3</span>
      </div>

      {/* Bottom-right scroll cue */}
      <div className="absolute bottom-8 right-6 sm:right-10 z-10 flex items-center gap-3 text-mist">
        <span className="mono text-[10px] tracking-widest3">SCROLL</span>
        <span className="block w-px h-10 bg-mist/40 relative overflow-hidden">
          <span className="absolute top-0 left-0 w-full h-1/2 bg-glow animate-[scrollLine_2s_ease-in-out_infinite]" />
        </span>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  )
}
