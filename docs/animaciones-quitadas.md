# Animaciones quitadas del homepage (28 nov 2026)

Se quitaron por rendimiento. Todo el código quedó guardado para poder regresarlas.

## Qué se quitó

1. **Prismas de las orillas** (`ParticlesBackground`): la red de puntos y líneas de colores de la marca que se movía a
   los lados de 6 secciones del inicio (solo se veía en compu, desde 960 px):
   sección diente, Agendar, Testimonios, Servicios destacados, Aseguranzas y convenios, Reseñas de Google.
2. **Fibras de luz del héroe** (`FibersBackground` → `GhostFibers`, WebGL): la animación de hilos de luz detrás del
   título de la primera pantalla. **Sigue en /nosotros/**: ahí no se tocó.

No se tocó el círculo con siluetas (`rings/Rings.tsx`) ni sus colores (`decor/palette.ts`).

## Cómo regresarlas

Todo el cambio está en `docs/animaciones-quitadas/quitar-prismas-y-fibras.patch`. Desde la carpeta del proyecto:

```powershell
git apply -R docs/animaciones-quitadas/quitar-prismas-y-fibras.patch
```

Si falla (porque esos archivos cambiaron después), el parche se puede leer a mano: cada bloque dice el archivo y las
líneas que había (las que empiezan con `-`). Lo principal:

- Volver a crear `src/components/decor/ParticlesBackground.tsx` y `src/styles/components/particles-bg.css` (completos
  en el parche) y su `@import` en `src/styles/index.css`.
- En cada sección, volver a poner `decor={<ParticlesBackground … />}` en su `<Band>` (en Reseñas iba dentro de un
  `<div className="reviews-top">`), y las máscaras `.particles-bg` de cada CSS de `src/styles/pages/home/`.
- Héroe: volver a poner `<FibersBackground lightMode={hero.theme === 'light'} />` en `Hero.tsx`, el prop `lightMode` en
  `FibersBackground.tsx` y las reglas `.fibers-bg` de `hero.css` y `home/canvas.css`.

El código anterior también está en git, en el commit `4221b6a` (rama `webpage-V1.12.11.26`).

## Animaciones que ahora se calman (mismo día)

No se quitaron: se mueven unas veces al aparecer y se quedan quietas. Repetirlas sin fin tenía al celular ~90 % ocupado en
la primera pantalla. Para que vuelvan a ser infinitas, cambia el número por `infinite` en su `animation:`:

| Animación | Veces | Archivo |
|---|---|---|
| Contorno luminoso (giro y respiro) | 3 | `src/styles/components/siri.css` y `src/styles/pages/home/contact.css` |
| Brillo del título y del logo | 2 | `src/styles/components/shiny-text.css` y `src/styles/layout/header.css` |
| Pulso del botón de WhatsApp | 3 | `src/styles/components/floating-contact.css` |

- Manchas de luz del fondo (`glass-lights.css`): ya no se desplazan (antes `glass-drift`, 32 s de ida y vuelta).
- Burbujas del héroe: siguen apareciendo, pero sin el desenfoque de vidrio (`backdrop-filter`) en `hero.css`.
- Párrafo del héroe: entra con fundido y subida (sin desenfoque) también en compu (`hero.css`).
