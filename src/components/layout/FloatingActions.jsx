import { ArrowUp, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { brand } from '../../data'

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const message = encodeURIComponent('Hola VitalDent, me gustaría agendar una cita.')

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${brand.whatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbenos por WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.013-5.11-2.861-6.963-1.848-1.85-4.32-2.866-6.953-2.868-5.437 0-9.862 4.422-9.866 9.86-.001 1.702.449 3.366 1.3 4.811L1.93 21.198l4.717-1.244zM17.473 14.382c-.3-.149-1.772-.874-2.046-.974-.274-.1-.474-.149-.674.15-.2.3-.772.974-.946 1.173-.175.2-.35.226-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.492-1.775-1.666-2.074-.175-.3-.019-.462.13-.611.135-.134.3-.349.45-.523.15-.174.2-.3.3-.5.1-.2.05-.374-.025-.524-.075-.15-.674-1.623-.924-2.224-.244-.588-.49-.508-.674-.517-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.374-.275.3-1.05 1.023-1.05 2.496 0 1.472 1.075 2.894 1.225 3.094.15.2 2.11 3.224 5.116 4.525.715.31 1.273.495 1.71.635.715.227 1.366.195 1.88.118.572-.085 1.772-.724 2.022-1.423.25-.7.25-1.3.175-1.423-.075-.125-.275-.199-.575-.349z" />
        </svg>
      </a>
    </>
  )
}
