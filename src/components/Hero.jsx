import { Link } from 'react-router-dom'
import { CalendarCheck, Phone, ShieldCheck, Star } from 'lucide-react'
import { brand, heroPhoto, stats } from '../data'
import Reveal from './Reveal'
import AnimatedCounter from './AnimatedCounter'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <span className="eyebrow">
            <ShieldCheck size={16} aria-hidden="true" /> Odontología moderna y sin dolor
          </span>
          <h1 className="hero-title">
            Tu sonrisa perfecta{' '}
            <span className="gradient-text">empieza aquí</span>
          </h1>
          <p className="hero-sub">
            En {brand.name} combinamos tecnología 3D, especialistas certificados y un trato
            humano para que cada visita sea una experiencia tranquila y sin dolor.
          </p>
          <div className="hero-actions">
            <Link to="/#contacto" className="btn btn-primary btn-lg">
              <CalendarCheck size={20} aria-hidden="true" /> Reservar mi cita
            </Link>
            <Link to="/servicios" className="btn btn-ghost btn-lg">
              Conocer servicios
            </Link>
          </div>
          <div className="hero-trust">
            <div className="stars" role="img" aria-label="Valoración 4.9 de 5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
              ))}
              <strong>4.9/5</strong>
            </div>
            <span className="trust-sep" />
            <p>
              +12.000 pacientes <br /> nos han confiado su sonrisa
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="hero-media">
          <div className="hero-video-frame">
            <div className="hero-video">
              <video
                src="/muelota.mp4"
                poster={heroPhoto}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                tabIndex="-1"
              />
            </div>
          </div>
          <a
            className="float-phone"
            href={`tel:${brand.phone.replace(/\s/g, '')}`}
            aria-label={`Llamar a ${brand.name}: ${brand.phone}`}
          >
            <Phone size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="stats-bar">
          {stats.map((s, i) => (
            <div key={s.label} className="stat" style={{ '--stat-delay': `${i * 140}ms` }}>
              <AnimatedCounter value={s.value} />
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
