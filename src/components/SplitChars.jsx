import useInView from '../hooks/useInView'

export default function SplitChars({ text, className = '', delay = 0, stagger = 25 }) {
  const [ref, inView] = useInView()
  const chars = [...text]
  return (
    <span ref={ref} className={`char-fade ${inView ? 'visible' : ''} ${className}`}>
      {chars.map((c, i) => (
        <span key={i} style={{ transitionDelay: `${delay + i * stagger}ms` }}>
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  )
}
