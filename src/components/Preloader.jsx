import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SmilePlus } from 'lucide-react'
import './Preloader.css'

const SEEN_KEY = 'vitaldent-preloader-seen'
const NAME = 'VitalDent'
const EASE_OUT = [0.22, 1, 0.36, 1]

/**
 * Pantalla de carga que aparece al entrar al sitio por primera vez en la
 * sesión. Muestra la marca animada y una barra de progreso; al terminar,
 * avisa a la app (onFinish) para montar el contenido mientras la cortina
 * se levanta.
 */
export default function Preloader({ onFinish }) {
  const reduceMotion = useReducedMotion()
  const [skip] = useState(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY) === '1') return true
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* almacenamiento no disponible */
    }
    return false
  })
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const finishedRef = useRef(false)

  const finish = () => {
    if (!finishedRef.current) {
      finishedRef.current = true
      onFinish()
    }
  }

  // Si ya se vio en esta sesión o hay preferencia de menos movimiento: saltar
  useEffect(() => {
    if (skip || reduceMotion) finish()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip, reduceMotion])

  // Bloquear el scroll mientras la pantalla de carga está visible
  useEffect(() => {
    if (skip || reduceMotion) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [skip, reduceMotion])

  // Progreso 0 → 100 con easing y salida
  useEffect(() => {
    if (skip || reduceMotion) return
    const start = performance.now()
    const DURATION = 1500
    let raf = 0
    let holdTimer = 0

    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        // Pequeña pausa, luego comienza la salida y se monta el sitio
        holdTimer = setTimeout(() => {
          setExiting(true)
          finish()
        }, 280)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(holdTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip, reduceMotion])

  return (
    <AnimatePresence>
      {!skip && !reduceMotion && !exiting && (
        <motion.div
          className="preloader"
          role="status"
          aria-label="Cargando VitalDent"
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="pl-blob pl-blob-1" aria-hidden="true" />
          <div className="pl-blob pl-blob-2" aria-hidden="true" />

          <div className="pl-inner">
            <motion.div
              className="pl-logo"
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <SmilePlus strokeWidth={1.8} aria-hidden="true" />
            </motion.div>

            <div className="pl-name" aria-label={NAME}>
              {NAME.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  className={`pl-letter ${i >= 5 ? 'pl-accent' : ''}`}
                  initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.55, ease: EASE_OUT }}
                >
                  {ch}
                </motion.span>
              ))}
            </div>

            <div className="pl-progress" aria-hidden="true">
              <motion.div
                className="pl-progress-fill"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.12 }}
              />
            </div>
            <div className="pl-count">{progress}%</div>

            <motion.p
              className="pl-tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.6 }}
            >
              Tu sonrisa, nuestra pasión
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
