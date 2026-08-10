import { Award, Mail, Phone } from 'lucide-react'
import { brand, team } from '../data'
import Reveal from './Reveal'

const toEmail = (name) =>
  `${name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\./g, '')
    .replace(/\s+/g, '.')}@${brand.name.toLowerCase()}.cl`

export default function Team() {
  return (
    <section id="equipo" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Nuestro equipo</span>
          <h2 className="section-title">
            Especialistas que <span className="gradient-text">te escuchan</span>
          </h2>
          <p className="section-sub">
            Cada área de tu salud bucal está a cargo de un profesional dedicado, cercano y en
            constante formación.
          </p>
        </Reveal>

        <div className="team-grid">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 80}>
              <article className="team-card">
                <div className="team-photo">
                  <img
                    src={member.photo}
                    alt={`Foto de ${member.name}, ${member.specialty}`}
                    loading="lazy"
                  />
                </div>

                <div className="team-info">
                  <span className="team-badge">
                    <Award size={13} aria-hidden="true" /> {member.experience} de experiencia
                  </span>
                  <h3>{member.name}</h3>
                   <p className="team-role">{member.role}</p>
                   <span className="team-specialty">{member.specialty}</span>
                   <div className="team-details">
                     <p className="team-bio">{member.bio}</p>
                     <div className="team-contacts">
                       <a href={`mailto:${toEmail(member.name)}`} aria-label={`Correo de ${member.name}`}>
                         <Mail size={17} aria-hidden="true" />
                       </a>
                       <a href={`tel:${brand.phone.replace(/\s/g, '')}`} aria-label={`Teléfono de la clínica para hablar con ${member.name}`}>
                         <Phone size={17} aria-hidden="true" />
                       </a>
                     </div>
                   </div>
                 </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
