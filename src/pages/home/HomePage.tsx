// ─────────────────────────────────────────────────────────────────────────────
// HOMEPAGE: arma la página de inicio con sus secciones, en el orden en que se ven.
//
// Para mover, quitar o agregar una sección, edita la lista de abajo.
// Cada sección vive en ./sections/ y sus textos en src/data/ (home.ts y otros).
// Estilos de las secciones: src/styles/pages/home/. Fondo compartido de toda la página: home/canvas.css.
//
// Rendimiento: el héroe va en el paquete principal; las demás secciones llegan en paquetes aparte (React.lazy) y cada una se
// "enciende" por su lado (su propio Suspense), en vez de preparar todo el inicio de golpe y trabar el celular. El HTML
// prerenderizado ya trae todas las secciones completas y visibles desde el principio (el prerender espera a los lazy).
// ─────────────────────────────────────────────────────────────────────────────

import { lazy, Suspense } from 'react'
import { GlassLights } from '@/components/decor/GlassLights'
import { PagePlasma } from '@/components/decor/PagePlasma'
import { Hero } from '@/pages/home/sections/Hero'
// Estilos que sus secciones importan por su cuenta: también aquí, para que sigan en el CSS principal (mismo orden que antes) y
// no lleguen tarde con su paquete diferido (la sección prerenderizada se vería un momento sin estilo).
import '@/features/booking/picker.css'
import '@/styles/pages/home/testimonials.css'

const SeccionDiente = lazy(() => import('@/pages/home/sections/SeccionDiente').then((m) => ({ default: m.SeccionDiente })))
const Schedule = lazy(() => import('@/pages/home/sections/Schedule').then((m) => ({ default: m.Schedule })))
const Testimonials = lazy(() => import('@/pages/home/sections/Testimonials').then((m) => ({ default: m.Testimonials })))
const FeaturedServices = lazy(() => import('@/pages/home/sections/FeaturedServices').then((m) => ({ default: m.FeaturedServices })))
const Partners = lazy(() => import('@/pages/home/sections/Partners').then((m) => ({ default: m.Partners })))
const Reviews = lazy(() => import('@/pages/home/sections/Reviews').then((m) => ({ default: m.Reviews })))
const ContactLocation = lazy(() => import('@/pages/home/sections/ContactLocation').then((m) => ({ default: m.ContactLocation })))

export function HomePage() {
  return (
    // Un solo fondo para toda la página (el degradado azul del hero, en App.tsx), fijo detrás de las secciones.
    <div className="home-canvas">
      {/* Como Servicios: manchas azules, lámpara de lava (PagePlasma) y la dorada encima de la lava. */}
      <GlassLights gold="none" />
      <PagePlasma />
      {/* Primera pantalla */}
      <Hero />
      {/* Tres mensajes animados con el scroll */}
      <Suspense>
        <SeccionDiente />
      </Suspense>
      {/* Agenda tu visita + formulario (id="agendar") */}
      <Suspense>
        <Schedule />
      </Suspense>
      {/* Testimonios de pacientes (solo si hay en src/data/testimonials.ts) */}
      <Suspense>
        <Testimonials />
      </Suspense>
      {/* Servicios destacados */}
      <Suspense>
        <FeaturedServices />
      </Suspense>
      {/* Aseguranzas y convenios */}
      <Suspense>
        <Partners />
      </Suspense>
      {/* Reseñas de Google */}
      <Suspense>
        <Reviews />
      </Suspense>
      {/* Contacto y ubicación (id="ubicacion") */}
      <Suspense>
        <ContactLocation />
      </Suspense>
    </div>
  )
}
