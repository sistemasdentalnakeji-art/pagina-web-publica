import { useEffect, useState, type RefObject } from 'react'
import type { Lang } from '@/config/routes'
import type { GoogleReviews } from '@/data/reviews'

/** Reseñas reales de api/reviews.ts. Devuelve `null` si no hay conexión (en desarrollo, sin llave o sin reseñas): el sitio deja los marcadores.
 *  Se piden cuando `near` (un elemento de la sección) queda a 800 px de la pantalla, no al abrir la página: así no compiten
 *  con la carga del inicio. */
export function useGoogleReviews(lang: Lang, near: RefObject<Element | null>) {
  const [data, setData] = useState<GoogleReviews | null>(null)

  useEffect(() => {
    const el = near.current
    if (!el) return
    const controller = new AbortController()
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        fetch(`/api/reviews?lang=${lang}`, { signal: controller.signal })
          .then((response) => (response.ok ? (response.json() as Promise<GoogleReviews>) : null))
          .then((json) => setData(json?.reviews.length ? json : null))
          .catch(() => {}) // sin conexión o respuesta que no es JSON (p. ej. en desarrollo): se quedan los marcadores
      },
      { rootMargin: '800px 0px' },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [lang, near])

  return data
}
