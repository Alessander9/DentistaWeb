import { Sparkles } from 'lucide-react'

const items = [
  'Limpieza profesional',
  'Ortodoncia invisible',
  'Implantes dentales',
  'Blanqueamiento LED',
  'Endodoncia sin dolor',
  'Odontopediatría',
  'Tecnología 3D',
  'Especialistas certificados',
]

function MarqueeRow({ ariaHidden = false }) {
  return (
    <div className="marquee-row" aria-hidden={ariaHidden}>
      {items.map((item, i) => (
        <span key={i} className="marquee-item">
          <Sparkles size={16} aria-hidden="true" />
          {item}
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    // La cinta es decorativa: el contenido real vive en las secciones de la página
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeRow />
        <MarqueeRow ariaHidden />
      </div>
    </div>
  )
}
