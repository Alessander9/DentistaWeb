import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { services } from '../data'
import Reveal from './Reveal'
import AccordionGallery from './AccordionGallery'

const accordionItems = services.map((service) => ({
  image: service.galleryPhoto,
  label: service.title,
  link: `/servicios/${service.slug}`,
  alt: `Especialidad de ${service.title} en VitalDent`,
}))

export default function Services() {
  return (
    <section id="servicios" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Nuestras especialidades</span>
          <h2 className="section-title">
            Cuidado dental completo <span className="gradient-text">para toda la familia</span>
          </h2>
          <p className="section-sub">
            Explora nuestras especialidades: pasa el mouse o toca cada panel para descubrirlas, y
            haz clic para conocer cada tratamiento en detalle.
          </p>
        </Reveal>

        <Reveal>
          <AccordionGallery
            items={accordionItems}
            defaultIndex={2}
            height={480}
            radius={20}
            gap={12}
            overlayColor="#0b2b2a"
            accentColor="#5eead4"
            duration={0.65}
          />
        </Reveal>

        <Reveal className="services-more">
          <Link to="/servicios" className="btn btn-ghost btn-lg">
            Ver todos los servicios <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
