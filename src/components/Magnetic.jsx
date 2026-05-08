import { useRef } from 'react'

export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    node.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
  }
  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = `translate3d(0,0,0)`
  }

  return (
    <span
      ref={ref}
      className={`magnet ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transition: 'transform .45s cubic-bezier(.2,.7,.2,1)' }}
    >
      {children}
    </span>
  )
}
