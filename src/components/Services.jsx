import { useState } from 'react'
import Reveal from './Reveal'
import SplitWords from './SplitWords'

const SERVICES = [
  {
    n: 'A',
    title: 'Brand & Identity',
    desc:
      'A complete language — logotype, typography, voice and motion principles — designed to feel like one breath across every surface.',
    list: ['Naming & narrative', 'Logotype + marks', 'Typography systems', 'Motion principles'],
  },
  {
    n: 'B',
    title: 'Atmospheric Sites',
    desc:
      'Bespoke websites where typography, sound, color and motion all serve a single mood. Hand-built, hand-tuned, hand-shipped.',
    list: ['Art direction', 'Custom WebGL & shaders', 'Motion choreography', 'Headless CMS'],
  },
  {
    n: 'C',
    title: 'Commerce with Care',
    desc:
      'Stores that don\'t feel like stores. Calm pacing, bespoke product theatre, payment flows that respect the buyer\'s attention.',
    list: ['Product theatre', 'Shopify / custom stack', 'Subscription & memberships', 'Post-purchase care'],
  },
  {
    n: 'D',
    title: 'Studio Residency',
    desc:
      'A long, slow partnership. We embed for a season — designing, writing, shipping, listening — until the brand has its own pulse.',
    list: ['Quarterly cadence', 'Embedded design', 'Editorial + content', 'Ongoing motion library'],
  },
]

export default function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="studio" className="relative px-6 sm:px-10 py-32 sm:py-44 border-t border-pearl/10">
      <div className="max-w-[1400px] mx-auto">
        <Reveal className="flex items-center gap-3 mb-14">
          <span className="block w-2 h-2 rounded-full bg-cyan" />
          <span className="mono text-[11px] tracking-widest3 text-mist">03 — STUDIO</span>
        </Reveal>

        <h2 className="display text-bone text-[7.5vw] sm:text-[5.5vw] leading-[0.96] mb-16 max-w-5xl">
          <SplitWords text="Four ways" stagger={70} />
          <span className="block">
            <SplitWords text="we make a thing" delay={200} stagger={70} />
          </span>
          <span className="block text-mist/60">
            <span className="display-italic">
              <SplitWords text="feel like itself." delay={400} stagger={70} />
            </span>
          </span>
        </h2>

        <ul className="border-t border-pearl/15">
          {SERVICES.map((s, i) => {
            const isOpen = open === i
            return (
              <li
                key={s.n}
                className="border-b border-pearl/15"
                onMouseEnter={() => setOpen(i)}
              >
                <button
                  type="button"
                  data-cursor="hover"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full text-left grid grid-cols-12 gap-6 py-8 sm:py-10 items-baseline"
                >
                  <span className="col-span-1 mono text-[11px] text-smoke">{s.n}</span>
                  <span className="col-span-11 sm:col-span-5 display text-bone text-3xl sm:text-5xl">
                    {s.title}
                  </span>
                  <span className="hidden sm:block col-span-5 text-mist text-[14px] leading-relaxed pr-8">
                    {s.desc}
                  </span>
                  <span
                    className="col-span-1 flex justify-end items-center text-mist transition-transform duration-500"
                    style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  </span>
                </button>

                <div
                  className="overflow-hidden transition-all duration-700"
                  style={{
                    maxHeight: isOpen ? 360 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="grid grid-cols-12 gap-6 pb-10">
                    <span className="hidden sm:block col-span-1" />
                    <div className="col-span-12 sm:col-span-11 grid sm:grid-cols-4 gap-4">
                      {s.list.map((item, j) => (
                        <div
                          key={j}
                          className="flex items-center gap-3 py-3 border-t border-pearl/10"
                        >
                          <span className="block w-1.5 h-1.5 rounded-full bg-glow" />
                          <span className="text-bone text-[14px]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
