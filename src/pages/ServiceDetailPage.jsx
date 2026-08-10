import { Link, useParams } from 'react-router-dom'
import {
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Star,
  Wallet,
} from 'lucide-react'
import { brand, getServiceBySlug, services } from '../data'
import Reveal from '../components/Reveal'
import FaqAccordion from '../components/FaqAccordion'
import serviceIcons from '../components/serviceIcons'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <section className="page-hero not-found">
        <div className="container page-hero-inner">
          <h1 className="page-hero-title">Servicio no encontrado</h1>
          <p className="page-hero-sub">
            El servicio que buscas no existe o ya no está disponible.
          </p>
          <Link to="/servicios" className="btn btn-primary btn-lg">
            Ver todos los servicios
          </Link>
        </div>
      </section>
    )
  }

  const Icon = serviceIcons[service.icon] || serviceIcons.Sparkles
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      {/* Hero del tratamiento */}
      <section className="detail-hero">
        <div className="hero-blob hero-blob-2" />
        <div className="container">
          <Reveal>
            <nav className="breadcrumb" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <Link to="/servicios">Servicios</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>

            <div className="detail-hero-grid">
              <div>
                <span
                  className="service-icon detail-hero-icon"
                  style={{ color: service.color, backgroundColor: `${service.color}1a` }}
                >
                  <Icon size={30} aria-hidden="true" />
                </span>
                <h1 className="page-hero-title">{service.title}</h1>
                <p className="page-hero-sub">{service.longDescription}</p>
                <div className="detail-meta">
                  <span>
                    <Clock size={18} aria-hidden="true" /> {service.duration}
                  </span>
                  <span>
                    <Wallet size={18} aria-hidden="true" /> {service.price}
                  </span>
                </div>
                <div className="hero-actions">
                  <Link to="/#contacto" className="btn btn-primary btn-lg">
                    <CalendarCheck size={20} aria-hidden="true" /> Reservar este servicio
                  </Link>
                  <a
                    className="btn btn-ghost btn-lg"
                    href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                      `Hola VitalDent 👋, me interesa el servicio de ${service.title}.`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Consultar por WhatsApp
                  </a>
                </div>
                <div className="detail-trust">
                  <span>
                    <Star size={15} fill="currentColor" aria-hidden="true" /> 4.9/5 · +500 reseñas
                  </span>
                  <span className="detail-trust-sep" aria-hidden="true" />
                  <span>12k+ pacientes felices</span>
                  <span className="detail-trust-sep" aria-hidden="true" />
                  <span>15+ años de experiencia</span>
                </div>
              </div>

              <div className="detail-hero-visual">
                <div className="detail-hero-photo">
                  <img
                    src={service.galleryPhoto}
                    alt={`Tratamiento de ${service.title} en VitalDent`}
                  />
                </div>
                <span className="detail-float-chip detail-float-chip--top">
                  <ShieldCheck size={15} aria-hidden="true" /> Garantía de calidad
                </span>
                <span className="detail-float-chip detail-float-chip--bottom">
                  <HeartHandshake size={15} aria-hidden="true" /> Atención sin dolor
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios · Proceso · FAQ */}
      <section className="section">
        <div className="container detail-layout">
          <div className="detail-main">
            <Reveal>
              <span className="eyebrow">Beneficios</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                ¿Qué obtienes con este tratamiento?
              </h2>
              <ul className="detail-benefits">
                {service.benefits.map((benefit) => (
                  <li key={benefit}>
                    <span
                      className="detail-benefit-icon"
                      style={{ color: service.color, backgroundColor: `${service.color}1a` }}
                    >
                      <CheckCircle2 aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <span className="eyebrow">¿Cómo funciona?</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                El proceso, paso a paso
              </h2>
              <ol className="process-list">
                {service.process.map((step, i) => (
                  <li key={step.title} className="process-step">
                    <span className="process-number">{i + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <span className="eyebrow">Preguntas frecuentes</span>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                Sobre este tratamiento
              </h2>
              <FaqAccordion faqs={service.faq} />
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="detail-side">
            <Reveal className="detail-card detail-card--cta">
              <h3>¿Hablamos de tu caso?</h3>
              <p>
                Cuéntanos tu situación y te orientamos sin compromiso. Respondemos en menos de 30
                minutos en horario hábil.
              </p>
              <Link to="/#contacto" className="btn btn-primary btn-block">
                Agendar evaluación
              </Link>
              <a
                className="btn btn-ghost btn-block"
                href={`tel:${brand.phone.replace(/\s/g, '')}`}
              >
                {brand.phone}
              </a>
            </Reveal>

            <Reveal delay={100} className="detail-card">
              <h3>Otros servicios</h3>
              <ul className="detail-other-list">
                {otherServices.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/servicios/${s.slug}`}>
                      <span className="detail-other-thumb">
                        <img src={s.galleryPhoto} alt="" loading="lazy" />
                      </span>
                      <span className="detail-other-name">{s.title}</span>
                      <ChevronRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* CTA final */}
      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Comienza hoy</span>
            <h2 className="section-title">
              Tu sonrisa está a <span className="gradient-text">un clic de distancia</span>
            </h2>
            <p className="section-sub">
              Agenda tu primera evaluación en VitalDent y descubre por qué miles de familias ya nos
              confían su salud bucal.
            </p>
            <Link to="/#contacto" className="btn btn-primary btn-lg">
              <CalendarCheck size={20} aria-hidden="true" /> Reservar mi cita
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
