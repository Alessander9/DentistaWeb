import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

/**
 * PageHero — hero reutilizable para páginas internas.
 * Los heroes del sitio comparten la misma estructura (blobs, breadcrumb,
 * eyebrow, título y subtítulo); solo cambia el contenido. Este componente
 * recibe ese contenido por props y cualquier elemento extra va en children
 * (iconos, meta, acciones, tarjetas visuales, stats, etc.).
 *
 * @param {string}   id          Opcional: id de la sección.
 * @param {string}   variant     'page' (por defecto) o 'detail' (con rejilla propia en children).
 * @param {string}   className   Clases extra (p. ej. 'not-found').
 * @param {Array}    breadcrumb  [{ label, to? }] — el último ítem sin `to` es la página actual.
 * @param {ReactNode} eyebrow    Etiqueta superior opcional.
 * @param {ReactNode} title      Título (h1).
 * @param {ReactNode} subtitle   Subtítulo opcional.
 * @param {ReactNode} children   Contenido extra tras el texto.
 */
export default function PageHero({
  id,
  variant = 'page',
  className = '',
  breadcrumb = [],
  eyebrow,
  title,
  subtitle,
  children,
}) {
  return (
    <section id={id} className={`page-hero page-hero--${variant} ${className}`.trim()}>
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="container">
        <Reveal className={variant === 'page' ? 'page-hero-inner' : undefined}>
          {breadcrumb.length > 0 && (
            <nav className="breadcrumb" aria-label="Ruta de navegación">
              {breadcrumb.map((item, i) => (
                <Fragment key={i}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {item.to ? (
                    <Link to={item.to}>{item.label}</Link>
                  ) : (
                    <span aria-current="page">{item.label}</span>
                  )}
                </Fragment>
              ))}
            </nav>
          )}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h1 className="page-hero-title">{title}</h1>}
          {subtitle && <p className="page-hero-sub">{subtitle}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
