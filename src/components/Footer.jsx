import { Link } from 'react-router-dom'
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone, SmilePlus, Youtube } from 'lucide-react'
import { brand, navLinks } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-cta">
        <div>
          <span className="footer-cta-kicker">Tu sonrisa merece cuidado experto</span>
          <h2>¿Listo para dar el siguiente paso?</h2>
          <p>Agenda una evaluación y descubre una experiencia dental más cercana, clara y tranquila.</p>
        </div>
        <Link className="footer-cta-button" to="/#contacto">
          Agendar mi evaluación <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand-footer">
            <span className="brand-logo">
              <SmilePlus size={22} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="brand-text">
              Vital<span className="brand-accent">Dent</span>
            </span>
          </Link>
          <p>
            Clínica dental de vanguardia. Tecnología 3D, especialistas certificados y atención sin
            dolor para toda la familia.
          </p>
          <div className="socials">
            <Link to="/" aria-label="Facebook">
              <Facebook size={18} aria-hidden="true" />
            </Link>
            <Link to="/" aria-label="Instagram">
              <Instagram size={18} aria-hidden="true" />
            </Link>
            <Link to="/" aria-label="YouTube">
              <Youtube size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-col">
          <h4>Explora</h4>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <h4>Contacto</h4>
          <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>
            <Phone size={16} aria-hidden="true" /> {brand.phone}
          </a>
          <a href={`mailto:${brand.email}`}>
            <Mail size={16} aria-hidden="true" /> {brand.email}
          </a>
          <p>
            <MapPin size={16} aria-hidden="true" /> {brand.address}
          </p>
        </div>

        <div className="footer-col footer-hours">
          <h4>Horarios de atención</h4>
          {brand.schedule.map((item) => (
            <p key={item.days}>
              <span>{item.days}</span>
              <strong>{item.hours}</strong>
            </p>
          ))}
          <span className="footer-status"><i aria-hidden="true" /> Atención con reserva previa</span>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {brand.name} — {brand.tagline}. Todos los derechos reservados.</span>
          <span>Hecho con 💙 para tu sonrisa</span>
        </div>
      </div>
    </footer>
  )
}
