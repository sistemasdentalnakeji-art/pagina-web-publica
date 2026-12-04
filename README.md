# Dental Nakeji — sitio web

Sitio de la clínica dental Dental Nakeji (Zona Río, Tijuana), en español e inglés: www.nakejidental.com.
React 19 + TypeScript + Vite. Cada página se arma como HTML estático al compilar (para que Google la lea completa) y después React la "activa" en el navegador.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las librerías (una sola vez). |
| `npm run dev` | Servidor local con recarga automática (http://localhost:5173). |
| `npm run typecheck` | Revisa los tipos de TypeScript. |
| `npm run lint` | Revisa el estilo del código (ESLint). |
| `npm run build` | Arma el sitio en `dist/` en modo vista previa (todo `noindex`). |
| `npm run build:prod` | Igual, pero indexable y con `sitemap.xml`. Es el que usa Vercel. |
| `npm run preview` | Sirve `dist/` para revisarlo en local. |

## Estructura

```
src/           El código (ver src/README.md: dónde editar cada cosa)
public/        Fotos, videos y logos que se publican tal cual
api/           Función de Vercel que trae las reseñas de Google
scripts/       prerender.mjs: genera el HTML de cada página al compilar
integrations/  Código que corre fuera del sitio (Google Apps Script de las citas)
```

En la raíz también están la configuración de las herramientas (`vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `vercel.json`, `.env.example`). `dist/` se genera al compilar y no va a git.

## Variables de entorno

Copia `.env.example` a `.env.local` y llena los valores. Las llaves secretas nunca se suben a git.
