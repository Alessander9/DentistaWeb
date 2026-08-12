import { useEffect, useRef, useState } from 'react'

/**
 * Wrapper que revela su contenido con una animación suave
 * cuando entra en el viewport (IntersectionObserver).
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    // Se dispara un poco antes de que el elemento entre al viewport (15% de la
    // altura de pantalla por debajo) para que el contenido ya esté apareciendo
    // cuando el usuario llega a él, en vez de esperar a que esté 12% visible.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px 15% 0px', threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
