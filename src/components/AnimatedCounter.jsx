import { useEffect, useRef, useState } from 'react'

/**
 * Contador animado: cuenta desde 0 hasta el valor al entrar en viewport.
 * Acepta valores como "15+", "12k+", "4.9/5" o "98%" — anima la parte
 * numérica y conserva el sufijo textual.
 */
export default function AnimatedCounter({ value, duration = 1600 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState('0')

  const number = parseFloat(value)
  const suffix = value.slice(String(number).length)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setDisplay(value)
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        if (reduced) {
          setDisplay(value)
          return
        }

        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
          const current = number * eased
          const decimals = value.includes('.') ? 1 : 0
          setDisplay(current.toFixed(decimals))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, number, duration])

  return (
    <strong ref={ref}>
      {display}
      {suffix}
    </strong>
  )
}
