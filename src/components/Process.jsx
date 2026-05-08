import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SplitWords from './SplitWords'

const STEPS = [
  {
    n: '01',
    label: 'LISTEN',
    title: 'A long, quiet conversation.',
    body:
      'Two weeks of reading, listening, walking. We don\'t open a design tool until we can describe the brand in three sentences without hedging.',
  },
  {
    n: '02',
    label: 'SHAPE',
    title: 'Find the temperature.',
    body:
      'Color, typography, voice and motion, sketched as a single chord. We build mood films before pages so the temperature is agreed before pixels.',
  },
  {
    n: '03',
    label: 'BUILD',
    title: 'Craft, on a slow burner.',
    body:
      'Hand-built front-ends, hand-tuned shaders, hand-typeset words. Every easing curve gets a name. Every silence gets a duration.',
  },
  {
    n: '04',
    label: 'TEND',
    title: 'A site is a living thing.',
    body:
      'After ship: a season of tending. Telemetry, editorial, motion patches. We don\'t leave a brand in the cold once it\'s walking.',
  },
]

export default function Process() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0) // 0..1 across the section

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height + window.innerHeight
      const passed = window.innerHeight - rect.top
      const p = Math.max(0, Math.min(1, passed / total))
      setProgress(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative px-6 sm:px-10 py-32 sm:py-44 border-t border-pearl/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <Reveal className="flex items-center gap-3 mb-14">
          <span className="block w-2 h-2 rounded-full bg-ember" />
          <span className="mono text-[11px] tracking-widest3 text-mist">04 — PROCESS</span>
        </Reveal>

        <h2 className="display text-bone text-[7.5vw] sm:text-[5.5vw] leading-[0.96] mb-20 max-w-5xl">
          <SplitWords text="Slow on purpose." stagger={70} />
          <span className="block text-mist/60">
            <span className="display-italic">
              <SplitWords text="Patient by design." delay={250} stagger={70} />
            </span>
          </span>
        </h2>

        <div className="relative grid md:grid-cols-12 gap-8">
          {/* progress rail */}
          <div className="hidden md:block md:col-span-1 relative">
            <div className="sticky top-32">
              <div className="relative w-px h-[60vh] bg-pearl/15 mx-auto">
                <div
                  className="absolute top-0 left-0 w-px bg-glow shadow-[0_0_12px_#C8FF3D]"
                  style={{ height: `${progress * 100}%`, transition: 'height .2s linear' }}
                />
              </div>
              <div className="mt-4 text-center mono text-[10px] tracking-widest2 text-smoke">
                {Math.round(progress * 100)}%
              </div>
            </div>
          </div>

          <div className="md:col-span-11 space-y-20 sm:space-y-32">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="grid sm:grid-cols-12 gap-6 sm:gap-10 items-start">
                  <div className="sm:col-span-3">
                    <div className="mono text-[10px] tracking-widest3 text-glow">— {s.label}</div>
                    <div className="display text-mist/40 text-7xl mt-2">{s.n}</div>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="display text-bone text-3xl sm:text-5xl leading-tight mb-4">
                      {s.title}
                    </h3>
                    <p className="text-mist text-[15px] leading-relaxed max-w-2xl">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
