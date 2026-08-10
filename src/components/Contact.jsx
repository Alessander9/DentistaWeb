import { useState } from 'react'
import {
  Award,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Smile,
  Star,
  Timer,
  Zap,
} from 'lucide-react'
import { brand, clinicPhoto, services } from '../data'
import Reveal from './Reveal'

const inputClass = 'input'

const chips = [
  { icon: Timer, label: 'Respuesta en 30 min' },
  { icon: ShieldCheck, label: 'Tecnología 3D' },
  { icon: Zap, label: 'Atención sin dolor' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const reset = () => {
    setSent(false)
    setForm({ name: '', phone: '', service: '', message: '' })
  }

  return (
    <section id="contacto" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Agenda tu cita</span>
          <h2 className="section-title">
            Da el primer paso hacia <span className="gradient-text">tu mejor sonrisa</span>
          </h2>
          <p className="section-sub">
            Cuéntanos qué necesitas y te contactaremos en menos de 30 minutos en horario hábil
            para agendar tu primera evaluación.
          </p>
        </Reveal>

        <div className="contact-layout">
          {/* Columna visual: imagen + badges + chips + información */}
          <Reveal className="contact-media">
            <div className="contact-media-frame">
              <img
                src={clinicPhoto}
                alt="Interior moderno de la clínica VitalDent"
                loading="lazy"
              />

              <span className="contact-media-tag">
                <Star size={13} fill="currentColor" aria-hidden="true" />
                4.9/5 · +500 reseñas
              </span>

              <div className="contact-media-badge contact-media-badge--patients">
                <span className="contact-media-badge-icon">
                  <Smile size={18} aria-hidden="true" />
                </span>
                <span>
                  <strong>12k+</strong>
                  <small>pacientes felices</small>
                </span>
              </div>

              <div className="contact-media-badge contact-media-badge--years">
                <span className="contact-media-badge-icon">
                  <Award size={18} aria-hidden="true" />
                </span>
                <span>
                  <strong>15+</strong>
                  <small>años de experiencia</small>
                </span>
              </div>

              <div className="contact-media-info">
                <p>
                  <MapPin size={16} aria-hidden="true" />
                  {brand.address}
                </p>
                <p>
                  <Clock size={16} aria-hidden="true" />
                  {brand.schedule.map((s) => `${s.days}: ${s.hours}`).join(' · ')}
                </p>
                <p>
                  <Phone size={16} aria-hidden="true" />
                  <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a>
                </p>
                <p>
                  <Mail size={16} aria-hidden="true" />
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>
                </p>
              </div>
            </div>

            <div className="contact-media-chips">
              {chips.map((chip) => (
                <span key={chip.label} className="contact-chip">
                  <chip.icon size={14} aria-hidden="true" />
                  {chip.label}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Columna formulario */}
          <Reveal delay={120}>
            <form className="contact-form" onSubmit={submit}>
              {sent ? (
                <div className="form-success">
                  <CheckCircle2 size={48} />
                  <h3>¡Solicitud enviada! 🎉</h3>
                  <p>
                    Gracias, <strong>{form.name || 'paciente'}</strong>. Te contactaremos muy pronto
                    para confirmar tu cita en VitalDent.
                  </p>
                  <button type="button" className="btn btn-ghost" onClick={reset}>
                    Enviar otra solicitud
                  </button>
                </div>
              ) : (
                <>
                  <div className="contact-form-heading">
                    <span className="form-step">Solicitud de cita</span>
                    <h3>Reserva tu evaluación</h3>
                    <p>Completa tus datos y te ayudaremos a encontrar el tratamiento ideal.</p>
                  </div>
                  <div className="form-row">
                    <label>
                      Nombre completo *
                      <input
                        className={inputClass}
                        name="name"
                        required
                        placeholder="Ej: María González"
                        value={form.name}
                        onChange={update}
                      />
                    </label>
                    <label>
                      Teléfono *
                      <input
                        className={inputClass}
                        name="phone"
                        required
                        type="tel"
                        placeholder="+56 9 1234 5678"
                        value={form.phone}
                        onChange={update}
                      />
                    </label>
                  </div>
                  <label>
                    Servicio de interés
                    <select
                      className={inputClass}
                      name="service"
                      value={form.service}
                      onChange={update}
                    >
                      <option value="">Selecciona un servicio</option>
                      {services.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Otro">Otro / No estoy seguro</option>
                    </select>
                  </label>
                  <label>
                    Cuéntanos tu caso
                    <textarea
                      className={inputClass}
                      name="message"
                      rows={4}
                      placeholder="¿Qué te gustaría mejorar o consultar?"
                      value={form.message}
                      onChange={update}
                    />
                  </label>
                  <button type="submit" className="btn btn-primary btn-lg btn-block">
                    <Send size={18} aria-hidden="true" /> Enviar solicitud
                  </button>
                  <p className="form-note">
                    Al enviar aceptas que te contactemos por teléfono o correo. Tus datos están
                    protegidos.
                  </p>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
