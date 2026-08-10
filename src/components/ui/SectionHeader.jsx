import Reveal from '../Reveal'

export default function SectionHeader({ eyebrow, title, description, className = '' }) {
  return (
    <Reveal className={`section-head ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-sub">{description}</p>}
    </Reveal>
  )
}
