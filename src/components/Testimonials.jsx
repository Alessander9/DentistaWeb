import { BadgeCheck, Quote, Star } from 'lucide-react'
import { heroPhoto, testimonials } from '../data'
import Reveal from './Reveal'

export default function Testimonials() {
  const rows = [testimonials, [...testimonials].reverse()]

  return (
    <section id="opiniones" className="section testimonials-section">
      <div className="container testimonials-container">
        <video
          className="testimonials-video-bg"
          src="/diente.mp4"
          poster={heroPhoto}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex="-1"
        />
        <div className="testimonials-veil" aria-hidden="true" />
        <Reveal className="section-head">
          <span className="eyebrow">Opiniones reales</span>
          <h2 className="section-title">
            Historias que nos <span className="gradient-text">motivan cada día</span>
          </h2>
          <p className="section-sub">
            La confianza de nuestros pacientes es el mejor resultado de nuestro trabajo.
          </p>
        </Reveal>

        <Reveal className="testimonials-marquee" delay={120}>
          {rows.map((row, rowIndex) => (
            <div className={`testimonials-marquee-row ${rowIndex ? 'marquee-reverse' : ''}`} key={rowIndex}>
              <div className="testimonials-marquee-track">
                {[...row, ...row].map((t, i) => (
                  <article className="testimonial-card" key={`${rowIndex}-${t.name}-${i}`}>
                    <div className="testimonial-card-topline">
                      <Quote className="testimonial-quote" size={30} aria-hidden="true" />
                      <span className="testimonial-verified"><BadgeCheck size={15} aria-hidden="true" /> Verificado</span>
                    </div>
                    <div className="stars" role="img" aria-label="5 de 5 estrellas">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} size={15} fill="currentColor" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="testimonial-text">“{t.quote}”</p>
                    <footer className="testimonial-author">
                      <img src={t.photo} alt={`Foto de ${t.name}`} loading="lazy" />
                      <div>
                        <strong>{t.name}</strong>
                        <span>{t.detail}</span>
                      </div>
                      <span className="testimonial-initials" aria-hidden="true">{t.name.split(' ').map((part) => part[0]).slice(-2).join('')}</span>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
