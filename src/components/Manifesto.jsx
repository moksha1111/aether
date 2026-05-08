import SplitWords from './SplitWords'
import Reveal from './Reveal'
import Marquee from './Marquee'

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative px-6 sm:px-10 py-32 sm:py-44">
      <div className="max-w-[1400px] mx-auto">
        <Reveal className="flex items-center gap-3 mb-14">
          <span className="block w-2 h-2 rounded-full bg-plasma" />
          <span className="mono text-[11px] tracking-widest3 text-mist">01 — MANIFESTO</span>
        </Reveal>

        <h2 className="display text-bone text-[7.5vw] sm:text-[5.5vw] leading-[0.96]">
          <span className="block">
            <SplitWords text="A website should" stagger={70} />
          </span>
          <span className="block">
            <SplitWords text="leave a feeling," delay={200} stagger={70} />
          </span>
          <span className="block text-mist/60">
            <SplitWords text="not just a footprint." delay={400} stagger={70} />
          </span>
        </h2>

        <div className="mt-24 grid md:grid-cols-3 gap-12 md:gap-16">
          <Reveal delay={0} className="border-l border-pearl/15 pl-6">
            <div className="mono text-[10px] tracking-widest3 text-glow mb-3">— TENET 01</div>
            <p className="display text-bone text-2xl leading-snug mb-3">Atmosphere first.</p>
            <p className="text-mist text-[14px] leading-relaxed">
              Color, motion and rhythm carry mood before any sentence does. We design the room before
              we hang the words.
            </p>
          </Reveal>
          <Reveal delay={150} className="border-l border-pearl/15 pl-6">
            <div className="mono text-[10px] tracking-widest3 text-glow mb-3">— TENET 02</div>
            <p className="display text-bone text-2xl leading-snug mb-3">Soul over slickness.</p>
            <p className="text-mist text-[14px] leading-relaxed">
              The hand should be visible. Imperfection, friction and slow gestures make a thing
              feel alive instead of automated.
            </p>
          </Reveal>
          <Reveal delay={300} className="border-l border-pearl/15 pl-6">
            <div className="mono text-[10px] tracking-widest3 text-glow mb-3">— TENET 03</div>
            <p className="display text-bone text-2xl leading-snug mb-3">Build to be felt.</p>
            <p className="text-mist text-[14px] leading-relaxed">
              Every transition is a breath. Every loading state is a held one. We tune the silence
              between the loud parts.
            </p>
          </Reveal>
        </div>
      </div>

      {/* atmosphere marquee */}
      <div className="mt-32 -mx-6 sm:-mx-10 border-y border-pearl/10 py-7">
        <Marquee>
          {[
            'PRESENCE',
            'TENSION',
            'TEMPO',
            'WEIGHT',
            'GRAIN',
            'SILENCE',
            'PULSE',
            'TEXTURE',
          ].map((w, i) => (
            <span key={i} className="display text-[7vw] text-bone px-12 flex items-center gap-12">
              {w}
              <span className="block w-3 h-3 rotate-45 bg-glow" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
