import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck } from 'lucide-react'
import { services, stats } from '../data'
import Reveal from '../components/Reveal'
import serviceIcons from '../components/serviceIcons'
import AnimatedCounter from '../components/AnimatedCounter'

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-blob hero-blob-1" />
        <div className="container page-hero-inner">
          <Reveal>
            <nav className="breadcrumb" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Servicios</span>
            </nav>
            <span className="eyebrow">Tratamientos completos</span>
            <h1 className="page-hero-title">
              Servicios dentales <span className="gradient-text">para toda la familia</span>
            </h1>
            <p className="page-hero-sub">
              Desde la prevención hasta la cirugía más compleja, cada tratamiento es planificado con
              tecnología 3D y ejecutado por especialistas certificados. Elige un servicio para ver
              sus detalles, beneficios y proceso paso a paso.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-page-grid">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon] || serviceIcons.Sparkles
              return (
                <Reveal key={service.slug} delay={(i % 3) * 90}>
                  <Link to={`/servicios/${service.slug}`} className="service-card service-card-link">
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
