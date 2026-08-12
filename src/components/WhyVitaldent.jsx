import { ScanLine, Award, HeartHandshake } from 'lucide-react'
import Reveal from './Reveal'
import ScrollSplitCard from './ScrollSplitCard'

const cards = [
  {
    icon: <ScanLine size={36} strokeWidth={1.6} aria-hidden="true" />,
    title: 'Tecnología 3D de punta',
    description:
      'Escáner intraoral, tomografías y planificación digital para diagnósticos precisos y tratamientos a la medida de tu boca.',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80',
    bgColor: '#eaf3fb',
    textColor: '#1c527c',
  },
  {
    icon: <Award size={36} strokeWidth={1.6} aria-hidden="true" />,
    title: 'Especialistas certificados',
    description:
      'Cada área de tu salud bucal está a cargo de un odontólogo dedicado, cercano y en constante formación.',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80',
    bgColor: '#0d9488',
    textColor: '#ffffff',
  },
  {
    icon: <HeartHandshake size={36} strokeWidth={1.6} aria-hidden="true" />,
    title: 'Atención sin dolor',
    description:
      'Anestesia computarizada, técnicas suaves y un trato humano que convierten cada visita en una experiencia tranquila.',
    image:
      'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=900&q=80',
    bgColor: '#0f172a',
    textColor: '#ffffff',
  },
]

export default function WhyVitaldent() {
  return (
    <section id="nosotros" className="why-vitaldent">
      <div className="container why-vitaldent-head">
        <Reveal className="section-head">
          <span className="eyebrow">Por qué VitalDent</span>
          <h2 className="section-title">
            Razones por las que <span className="gradient-text">miles de familias</span> nos eligen
          </h2>
          <p className="section-sub">
            Desliza para descubrir lo que nos hace diferentes: tecnología, especialistas y un trato
            humano que se nota en cada detalle.
          </p>
        </Reveal>
      </div>

      <ScrollSplitCard
        imageSrc="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80"
        cards={cards}
      />
    </section>
  )
}
