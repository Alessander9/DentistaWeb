import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion'
import './ScrollSplitCard.css'

// Textura de grano autónoma (SVG inline) para el dorso de las tarjetas
const NOISE_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E"

/**
 * ScrollSplitCard — tarjeta que se separa en tres paneles y gira (flip)
 * mientras el usuario hace scroll. Basado en el componente Scroll Split
 * Card de Componentry (https://componentry.dev/docs/components/scroll-split-card).
 *
 * @param {string}   imageSrc      Imagen frontal que se divide en 3 paneles.
 * @param {Array}    cards         Hasta 3 tarjetas { title, description, bgColor, textColor, icon }.
 * @param {object}   containerRef  Opcional: ref del contenedor de scroll (si no se pasa, usa la ventana).
 */
export default function ScrollSplitCard({
  className = '',
  imageSrc,
  cards = [],
  containerRef: externalContainerRef,
}) {
  const containerRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: externalContainerRef,
    offset: ['start start', 'end end'],
  })

  // Etapa 1→2: separación (0–0.4); luego 2→3: se vuelven a acercar (0.4–0.8)
  const leftX = useTransform(scrollYProgress, [0, 0.4, 0.8], [0, -48, -24])
  const rightX = useTransform(scrollYProgress, [0, 0.4, 0.8], [0, 48, 24])
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.9])

  // Etapa 2→3: giro de 180° (flip)
  const rotateY = useTransform(scrollYProgress, [0.4, 0.8], [0, 180])
  // Tras el flip en Y, el Z positivo se ve en contra de las agujas del reloj
  const rotateZLeft = useTransform(scrollYProgress, [0.4, 0.8], [0, 6])
  const rotateZRight = useTransform(scrollYProgress, [0.4, 0.8], [0, -6])

  // Bordes/sombras dinámicos: al inicio se ve UNA imagen plana
  const borderRadiusLeft = useTransform(scrollYProgress, [0, 0.2], ['16px 0px 0px 16px', '16px 16px 16px 16px'])
  const borderRadiusMiddle = useTransform(scrollYProgress, [0, 0.2], ['0px 0px 0px 0px', '16px 16px 16px 16px'])
  const borderRadiusRight = useTransform(scrollYProgress, [0, 0.2], ['0px 16px 16px 0px', '16px 16px 16px 16px'])
  const borderOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 0.2])
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 0.4])
  const boxShadow = useMotionTemplate`inset 0 1px 1px rgba(255, 255, 255, ${borderOpacity}), inset 0 -24px 48px rgba(0, 0, 0, ${shadowOpacity}), 0 25px 50px -12px rgba(0, 0, 0, ${shadowOpacity})`

  // Texto final que aparece al terminar el recorrido (las tarjetas se mantienen
  // en su sitio para no quedar ocultas bajo la barra de navegación)
  const textOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1])
  const textY = useTransform(scrollYProgress, [0.8, 1], [40, 0])

  const radiusFor = (i) => (i === 0 ? borderRadiusLeft : i === 2 ? borderRadiusRight : borderRadiusMiddle)

  // Con prefers-reduced-motion mostramos las tarjetas ya volteadas, sin animación
  if (reduceMotion) {
    return (
      <div ref={containerRef} className={`ssc ssc-static ${className}`}>
        <div className="ssc-static-cards">
          {cards.slice(0, 3).map((card, i) => (
            <div
              key={i}
              className="ssc-back ssc-back-static"
              style={{ backgroundColor: card.bgColor, color: card.textColor, borderRadius: '16px' }}
            >
              <div className="ssc-noise" style={{ backgroundImage: `url("${NOISE_URI}")` }} />
              {card.image && (
                <div
                  className="ssc-back-media"
                  style={{ backgroundImage: `url(${card.image})` }}
                />
              )}
              <div className="ssc-back-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={`ssc ${className}`}>
      <div className="ssc-viewport">
        <motion.div
          className="ssc-cards"
          style={{ scale, transformStyle: 'preserve-3d' }}
        >
          {cards.slice(0, 3).map((card, i) => (
            <motion.div
              key={i}
              className="ssc-card"
              style={{
                x: i === 0 ? leftX : i === 2 ? rightX : 0,
                rotateY,
                rotateZ: i === 0 ? rotateZLeft : i === 2 ? rotateZRight : 0,
                zIndex: i, // Izquierda bajo el centro, derecha sobre el centro
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Cara frontal: imagen original dividida */}
              <motion.div
                className="ssc-face"
                style={{ zIndex: 2, borderRadius: radiusFor(i), boxShadow }}
              >
                <div
                  className="ssc-face-img"
                  style={{
                    left: `${-100 * i}%`,
                    backgroundImage: `url(${imageSrc})`,
                    backgroundSize: '100% 100%',
                    backgroundPosition: 'center',
                  }}
                />
              </motion.div>

              {/* Cara trasera: tarjeta de contenido */}
              <motion.div
                className="ssc-back"
                style={{
                  backgroundColor: card.bgColor,
                  color: card.textColor,
                  transform: 'rotateY(180deg)',
                  zIndex: 1,
                  borderRadius: radiusFor(i),
                  boxShadow,
                }}
              >
                <div className="ssc-noise" style={{ backgroundImage: `url("${NOISE_URI}")` }} />
                {card.image && (
                  <div
                    className="ssc-back-media"
                    style={{ backgroundImage: `url(${card.image})` }}
                  />
                )}
                <div className="ssc-back-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Texto final fijo en el viewport pegajoso */}
        <motion.div className="ssc-end" style={{ opacity: textOpacity, y: textY }}>
          <p>¿Te unes a nuestra familia de pacientes?</p>
        </motion.div>
      </div>
    </div>
  )
}
