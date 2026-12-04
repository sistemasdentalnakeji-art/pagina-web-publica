// ─────────────────────────────────────────────────────────────────────────────
// FONDO DE FIBRAS: GhostFibers de React Bits (https://reactbits.dev/backgrounds/ghost-fibers) con los colores de la marca.
// En todo el Inicio (fijo del tamaño de la pantalla) y arriba de /nosotros/ (regresó el 03-12-2026, encima del degradado azul
// y debajo del contenido).
// Rendimiento: el código de las fibras (~1250 líneas) se descarga aparte y solo cuando la página ya cargó; el prerender deja
// el contenedor vacío. GhostFibers dibuja a ~30 fps, baja de resolución solo si el equipo va lento y se pausa fuera de
// pantalla, con la pestaña oculta, con "reducir movimiento" y con "Pausar animaciones" (evento `motionchange`).
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState, type ComponentType } from 'react'
import type { GhostFibersProps, SoftLook } from '@/components/decor/GhostFibers'
import { motionOff } from '@/lib/motion'
import '@/styles/components/ghost-fibers.css'

// Modo ligero sin tarjeta gráfica (GhostFibers): copia del degradado fijo de la página (page-gradient.css: dos manchas
// radiales sobre azul noche) pintada debajo de las fibras, para que su capa sea opaca y el navegador no mezcle nada debajo.
// Si cambia el degradado en page-gradient.css, cambiarlo también aquí.
const GRADIENT_SPOTS = [
  // [radio x, radio y, centro x, centro y, color, opacidad]: en el orden en que se pintan (la del CSS que va encima, al final).
  [0.4, 0.45, 0.82, 0.7, '63, 181, 200', 0.22],
  [0.55, 0.6, 0.7, 0.45, '47, 99, 173', 0.55]
] as const

const paintPageGradient: NonNullable<SoftLook['backdrop']> =(ctx, rect, scale) => {
  const view = document.querySelector('.page-gradient__view')
  const box = view?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight)
  ctx.scale(scale, scale)
  ctx.translate(box.left - rect.left, box.top - rect.top)
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-night').trim() || '#0a1529'
  ctx.fillRect(rect.left - box.left, rect.top - box.top, rect.width, rect.height)
  for (const [rx, ry, cx, cy, rgb, alpha] of GRADIENT_SPOTS) {
    ctx.save()
    ctx.translate(cx * box.width, cy * box.height)
    ctx.scale(rx * box.width, ry * box.height)
    const spot = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    spot.addColorStop(0, `rgba(${rgb}, ${alpha})`)
    spot.addColorStop(0.7, `rgba(${rgb}, 0)`)
    ctx.fillStyle = spot
    ctx.fillRect(-cx / rx, -cy / ry, 1 / rx, 1 / ry)
    ctx.restore()
  }
}

// Con el degradado debajo la capa es opaca (lo más barato).
const SOFT_FIXED: SoftLook = { backdrop: paintPageGradient }

export function FibersBackground({ lightMode = false }: { lightMode?: boolean }) {
  const [Fibers, setFibers] = useState<ComponentType<GhostFibersProps> | null>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    let alive = true
    import('@/components/decor/GhostFibers').then((m) => alive && setFibers(() => m.GhostFibers))
    const sync = () => setPaused(motionOff())
    sync()
    window.addEventListener('motionchange', sync)
    return () => {
      alive = false
      window.removeEventListener('motionchange', sync)
    }
  }, [])

  return (
    <div className="fibers-bg" aria-hidden="true">
      {Fibers && (
        <Fibers
          className="fibers-bg__view"
          glowColor="#2f63ad"
          secondaryColor="#3fb5c8"
          lineColor="#bfe9f5"
          dpr={0.75}
          lightMode={lightMode}
          paused={paused}
          softLook={SOFT_FIXED}
        />
      )}
    </div>
  )
}
