// Navegador que dibuja sin tarjeta gráfica (aceleración por hardware apagada o GPU bloqueada): Chrome compone la página
// por CPU y WebGL va por WARP o SwiftShader. Ahí cada capa de pantalla completa que se mezcla, se escala o se desenfoca
// cuesta milisegundos por cuadro. `failIfMajorPerformanceCaveat` hace que el contexto WebGL falle justo en ese caso (Chrome,
// Edge y Firefox); sin WebGL también cuenta como modo ligero.
// Marca <html data-render="soft">: el CSS quita ahí lo que más cuesta (vidrio esmerilado) y las fibras usan su modo ligero
// (GhostFibers.tsx). Solo se llama desde efectos (en Node no hay document).
let soft: boolean | undefined

export function softRender(): boolean {
  if (soft !== undefined) return soft
  const probe = document.createElement('canvas')
  const options: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true }
  const gl = probe.getContext('webgl2', options) ?? probe.getContext('webgl', options)
  soft = !gl
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  if (soft) document.documentElement.dataset.render = 'soft'
  return soft
}
