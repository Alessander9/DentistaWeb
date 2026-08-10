import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior }))
        return
      }
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname, hash, key])

  return null
}
