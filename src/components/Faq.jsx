import { MessageCircle, ShieldCheck } from 'lucide-react'
import { brand, faqs } from '../data'
import Reveal from './Reveal'
import FaqAccordion from './FaqAccordion'

export default function Faq() {
  return (
    <section id="faq" className="section section-soft">
      <div className="container faq-layout">
        <Reveal className="section-head faq-head">
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="section-title">
            Resolvemos tus <span className="gradient-text">dudas</span>
          </h2>
          <p className="section-sub">
            ¿Tienes otra pregunta? Escríbenos por WhatsApp y te respondemos en minutos.
          </p>
          <a className="faq-contact-link" href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Hablar con un especialista
          </a>
          <div className="faq-trust-note"><ShieldCheck size={18} aria-hidden="true" /> Respuestas claras, sin tecnicismos</div>
        </Reveal>

        <Reveal>
          <FaqAccordion faqs={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
