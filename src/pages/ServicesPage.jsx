import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck } from 'lucide-react'
import { services, stats } from '../data'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import serviceIcons from '../components/serviceIcons'
import AnimatedCounter from '../components/AnimatedCounter'

// Efectos tecnológicos por tarjeta: foco de luz que sigue al cursor e inclinación 3D
const handleCardMove = (e) => {
  const card = e.currentTarget
  const r = card.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  card.style.setProperty('--mx', `${e.clientX - r.left}px`)
  card.style.setProperty('--my', `${e.clientY - r.top}px`)
  card.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`)
  card.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`)
}

const handleCardLeave = (e) => {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Inicio', to: '/' }, { label: 'Servicios' }]}
        eyebrow="Tratamientos completos"
        title={
          <>
            Servicios dentales <span className="gradient-text">para toda la familia</span>
          </>
        }
        subtitle="Desde la prevención hasta la cirugía más compleja, cada tratamiento es planificado con tecnología 3D y ejecutado por especialistas certificados. Elige un servicio para ver sus detalles, beneficios y proceso paso a paso."
      />

      <section className="section">
        <div className="container">
          <div className="services-page-grid">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon] || serviceIcons.Sparkles
              return (
                <Reveal key={service.slug} delay={(i % 3) * 90}>
                  <Link
                    to={`/servicios/${service.slug}`}
                    className="service-card service-card-link service-card-tech"
                    onMouseMove={handleCardMove}
                    onMouseLeave={handleCardLeave}
                  >
                    <span className="service-card-glow" aria-hidden="true" />
                    <div
                      className="service-card-photo"
                      style={{
                        backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.72) 55%, rgba(255,255,255,0.9) 100%), url(${service.photo})`,
                      }}
                      aria-hidden="true"
                    />
                    <div className="service-card-top">
                      <span
                        className="service-icon"
                        style={{ color: service.color, backgroundColor: `${service.color}1a` }}
                      >
                        <Icon size={26} aria-hidden="true" />
                      </span>
                      <span className="service-price">{service.price}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="service-benefits-preview">
                      {service.benefits.slice(0, 2).map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                    <span className="card-link">
                      Ver detalle <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container cta-banner">
          <Reveal className="cta-banner-inner">
            <div>
              <h2 className="section-title" style={{ marginBottom: '0.6rem' }}>
                ¿No sabes cuál necesitas?
              </h2>
              <p className="section-sub">
                Cuéntanos qué te preocupa y nuestra evaluadora dental te orientará gratis por
                teléfono o WhatsApp.
              </p>
            </div>
            <Link to="/#contacto" className="btn btn-primary btn-lg">
              <CalendarCheck size={20} aria-hidden="true" /> Pedir orientación
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="stats-bar stats-bar-flush">
            {stats.map((s, i) => (
              <div key={s.label} className="stat" style={{ '--stat-delay': `${i * 140}ms` }}>
                <AnimatedCounter value={s.value} />
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
