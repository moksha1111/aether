import { useRef, useState } from 'react'
import Reveal from './Reveal'
import SplitWords from './SplitWords'

const PROJECTS = [
  {
    n: '01',
    title: 'Halcyon',
    year: '2025',
    role: 'Brand · Site · Motion',
    type: 'Hospitality',
    grad: 'linear-gradient(135deg,#1a0f2e 0%,#3a1a4a 45%,#FF5C8A 100%)',
    accent: '#FF5C8A',
  },
  {
    n: '02',
    title: 'Northbound',
    year: '2024',
    role: 'Site · WebGL',
    type: 'Cultural',
    grad: 'linear-gradient(135deg,#06121a 0%,#0c324a 50%,#5CE8FF 100%)',
    accent: '#5CE8FF',
  },
  {
    n: '03',
    title: 'Field Notes',
    year: '2024',
    role: 'Editorial · Type',
    type: 'Publication',
    grad: 'linear-gradient(135deg,#161510 0%,#3a3520 50%,#C8FF3D 100%)',
    accent: '#C8FF3D',
  },
  {
    n: '04',
    title: 'Quietude',
    year: '2024',
    role: 'Brand · Identity',
    type: 'Architecture',
    grad: 'linear-gradient(135deg,#1a1a1a 0%,#2a2a2a 50%,#EDEDF0 100%)',
    accent: '#EDEDF0',
  },
  {
    n: '05',
    title: 'Ember & Ash',
    year: '2023',
    role: 'Site · Commerce',
    type: 'Atelier',
    grad: 'linear-gradient(135deg,#1a0a08 0%,#3a1410 50%,#FF7A3C 100%)',
    accent: '#FF7A3C',
  },
  {
    n: '06',
    title: 'Hum',
    year: '2023',
    role: 'Brand · Sound · Site',
    type: 'Studio',
    grad: 'linear-gradient(135deg,#0e0e14 0%,#26202c 50%,#7B4FA0 100%)',
    accent: '#B69BD0',
  },
]

function FloatingPreview({ active, x, y, project }) {
  if (!project) return null
  return (
    <div
      className="pointer-events-none fixed z-30 hidden md:block"
      style={{
        top: y,
        left: x,
        transform: `translate(-50%, -50%) scale(${active ? 1 : 0.7})`,
        opacity: active ? 1 : 0,
        transition: 'opacity .35s ease, transform .55s cubic-bezier(.2,.7,.2,1)',
      }}
    >
      <div
        className="w-[340px] h-[420px] rounded-[6px] overflow-hidden relative shadow-2xl"
        style={{ background: project.grad }}
      >
        <div className="absolute inset-0 mix-blend-overlay opacity-60"
             style={{
               backgroundImage:
                 "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
             }}
        />
        <div className="absolute top-5 left-5 right-5 flex items-center justify-between mono text-[10px] tracking-widest2 text-bone/85">
          <span>{project.type}</span>
          <span>{project.year}</span>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <div className="mono text-[10px] tracking-widest2 text-bone/70 mb-2">— {project.role}</div>
          <div className="display text-bone text-3xl">{project.title}</div>
        </div>
        <div
          className="absolute bottom-0 left-0 h-1 transition-all duration-700"
          style={{ width: '100%', background: project.accent, opacity: 0.9 }}
        />
      </div>
    </div>
  )
}

export default function Work() {
  const [hovered, setHovered] = useState(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  const handleMove = (e) => {
    targetRef.current.x = e.clientX
    targetRef.current.y = e.clientY
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      setPos({ x: targetRef.current.x, y: targetRef.current.y })
      rafRef.current = null
    })
  }

  return (
    <section id="work" className="relative px-6 sm:px-10 py-32 sm:py-44 border-t border-pearl/10">
      <div className="max-w-[1400px] mx-auto">
        <Reveal className="flex items-center gap-3 mb-14">
          <span className="block w-2 h-2 rounded-full bg-glow" />
          <span className="mono text-[11px] tracking-widest3 text-mist">02 — SELECTED WORK</span>
        </Reveal>

        <h2 className="display text-bone text-[7.5vw] sm:text-[5.5vw] leading-[0.96] mb-20">
          <SplitWords text="Things we have" stagger={70} />
          <span className="block">
            <span className="display-italic text-glow">
              <SplitWords text="set in motion." delay={250} stagger={70} />
            </span>
          </span>
        </h2>

        <ul
          className="border-t border-pearl/15"
          onMouseMove={handleMove}
          onMouseLeave={() => setHovered(null)}
        >
          {PROJECTS.map((p, i) => (
            <li
              key={p.n}
              className="border-b border-pearl/15 group"
              onMouseEnter={() => setHovered(p)}
              data-cursor="hover"
            >
              <a
                href="#contact"
                className="flex items-center justify-between gap-6 py-7 sm:py-9 transition-all duration-700"
                style={{
                  paddingLeft: hovered && hovered.n === p.n ? '2.5rem' : '0',
                  color: hovered && hovered.n === p.n ? p.accent : undefined,
                }}
              >
                <div className="flex items-center gap-6 sm:gap-12 min-w-0">
                  <span className="mono text-[11px] text-smoke">{p.n}</span>
                  <span className="display text-[8vw] sm:text-[5vw] leading-none transition-all duration-700 group-hover:translate-x-2">
                    <span className={`transition-all duration-700 ${hovered && hovered.n === p.n ? 'italic' : ''}`}>
                      {p.title}
                    </span>
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-10 mono text-[11px] tracking-widest2 text-mist whitespace-nowrap">
                  <span>{p.role}</span>
                  <span>{p.year}</span>
                  <span
                    className="block w-9 h-9 rounded-full border border-pearl/25 flex items-center justify-center transition-all duration-500 group-hover:border-current group-hover:rotate-[-45deg]"
                    style={{ borderColor: hovered && hovered.n === p.n ? p.accent : undefined }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <FloatingPreview active={!!hovered} x={pos.x} y={pos.y} project={hovered} />

        <Reveal className="mt-16 flex justify-end">
          <a href="#contact" data-cursor="hover" className="ulink mono text-[11px] tracking-widest2 text-mist">
            FULL ARCHIVE — 28 PROJECTS →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
