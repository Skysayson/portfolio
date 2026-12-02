import { useRef, useEffect } from 'react'

// A link/button that leans slightly toward the cursor while hovered, then
// springs back on leave. Deliberately subtle — a light tactile cue, not a toy.
export default function Magnetic({
  href,
  external,
  className = '',
  children,
  strength = 0.22,
  max = 8,
  ...rest
}) {
  const ref = useRef(null)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const onMove = (e) => {
    if (reduce.current) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const clamp = (v) => Math.max(-max, Math.min(max, v))
    const x = clamp((e.clientX - (r.left + r.width / 2)) * strength)
    const y = clamp((e.clientY - (r.top + r.height / 2)) * strength)
    el.style.transform = `translate(${x}px, ${y}px)`
  }

  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = ''
  }

  const linkAttrs = external ? { target: '_blank', rel: 'noreferrer' } : {}

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      {...linkAttrs}
      {...rest}
    >
      {children}
    </a>
  )
}
