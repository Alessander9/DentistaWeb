import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, SmilePlus, X } from 'lucide-react'
import { navLinks } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cierra el menú móvil al cambiar de página
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className={`navbar ${scrolled || open ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-logo">
            <SmilePlus size={22} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="brand-text">
            Vital<span className="brand-accent">Dent</span>
          </span>
        </Link>

        <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Principal">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link to="/#contacto" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Reservar cita
          </Link>
        </nav>

        <button
          className="nav-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
