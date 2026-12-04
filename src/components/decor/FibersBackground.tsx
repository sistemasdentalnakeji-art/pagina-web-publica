// ─────────────────────────────────────────────────────────────────────────────
// FONDO DE FIBRAS: GhostFibers de React Bits (https://reactbits.dev/backgrounds/ghost-fibers) con los colores de la marca.
// En todo el Inicio (fijo del tamaño de la pantalla) y arriba de /nosotros/ (regresó el 03-12-2026, encima del degradado azul
// y debajo del contenido).
// Rendimiento: el código de las fibras (~1250 líneas) se descarga aparte y solo cuando la página ya cargó; el prerender deja
// el contenedor vacío. GhostFibers dibuja a ~30 fps, baja de resolución solo si el equipo va lento y se pausa fuera de
// pantalla, con la pestaña oculta, con "reducir movimiento" y con "Pausar animaciones" (evento `motionchange`).
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState, type ComponentType } from 'react'
import type { GhostFibersProps } from '@/components/decor/GhostFibers'
import { motionOff } from '@/lib/motion'
import '@/styles/components/ghost-fibers.css'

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
        />
      )}
    </div>
  )
}
