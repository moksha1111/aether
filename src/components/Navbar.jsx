import { useEffect, useState } from 'react'

function Clock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = () => {
      const d = new Date()
      const h = d.getHours().toString().padStart(2, '0')
      const m = d.getMinutes().toString().padStart(2, '0')
      const s = d.getSeconds().toString().padStart(2, '0')
      setTime(`${h}:${m}:${s}`)
    }
    fmt()
    const id = setInterval(fmt, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="mono text-[11px] tracking-widest2 text-mist">{time} CET</span>
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-6 sm:px-10 py-5 transition-all duration-500 ${
        scrolled ? 'backdrop-blur-md bg-void/40' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3" data-cursor="hover">
          <span className="block w-2 h-2 rounded-full bg-glow breathe shadow-[0_0_18px_#C8FF3D]" />
          <span className="display text-bone text-xl tracking-tight">aether</span>
          <span className="hidden sm:inline mono text-[10px] tracking-widest3 text-smoke ml-2">/ DIGITAL ATMOSPHERES</span>
        </a>

        <nav className="hidden md:flex items-center gap-9 text-sm text-mist">
          <a href="#manifesto" className="ulink" data-cursor="hover">Manifesto</a>
          <a href="#work" className="ulink" data-cursor="hover">Work</a>
          <a href="#studio" className="ulink" data-cursor="hover">Studio</a>
          <a href="#contact" className="ulink" data-cursor="hover">Contact</a>
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <Clock />
          <a
            href="#contact"
            data-cursor="hover"
            className="mono text-[11px] tracking-widest2 px-4 py-2 rounded-full border border-pearl/20 text-bone hover:bg-bone hover:text-void transition-colors"
          >
            START A PROJECT
          </a>
        </div>
      </div>
    </header>
  )
}
