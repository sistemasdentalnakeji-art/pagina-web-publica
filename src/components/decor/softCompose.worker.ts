// Arma cada cuadro del modo ligero de GhostFibers (sin tarjeta gráfica) fuera del hilo principal: fondo + fibras con su
// opacidad y desvanecido, al tamaño exacto de la pantalla. En el hilo principal esto lo ocupaba ~20 ms de golpe en 2K y la
// página perdía cuadros; aquí el hilo principal solo copia las fibras (~4 ms).

export interface SoftSetup {
  width: number
  height: number
  backdrop: ImageBitmap | null
  opacity: number
  fadeFrom?: number
}

export interface SoftJob {
  id: number
  fibers: ImageBitmap | null
  alpha: number // 0 a 1: las fibras se van o regresan (SoftLook.hideAfter)
}

let setup: SoftSetup = { width: 1, height: 1, backdrop: null, opacity: 1 }
let compose = new OffscreenCanvas(1, 1)
let scratch: OffscreenCanvas | null = null // fibras con su desvanecido, antes de ponerlas sobre el fondo

self.onmessage = ({ data }: MessageEvent<SoftSetup | SoftJob>) => {
  if (!('id' in data)) {
    setup.backdrop?.close()
    setup = data
    compose = new OffscreenCanvas(data.width, data.height)
    scratch = data.fadeFrom === undefined ? null : new OffscreenCanvas(data.width, data.height)
    return
  }
  const { width, height, backdrop, opacity, fadeFrom } = setup
  const context = compose.getContext('2d', { alpha: !backdrop })
  if (!context) return
  if (backdrop) context.drawImage(backdrop, 0, 0)
  else context.clearRect(0, 0, width, height)
  if (data.fibers) {
    let fibers: ImageBitmap | OffscreenCanvas = data.fibers
    const scratchContext = scratch?.getContext('2d')
    if (scratch && scratchContext && fadeFrom !== undefined) {
      scratchContext.clearRect(0, 0, width, height)
      scratchContext.drawImage(fibers, 0, 0, width, height)
      const mask = scratchContext.createLinearGradient(0, 0, 0, height)
      mask.addColorStop(fadeFrom, '#000')
      mask.addColorStop(1, 'transparent')
      scratchContext.globalCompositeOperation = 'destination-in'
      scratchContext.fillStyle = mask
      scratchContext.fillRect(0, 0, width, height)
      scratchContext.globalCompositeOperation = 'source-over'
      fibers = scratch
    }
    context.globalAlpha = opacity * data.alpha
    context.drawImage(fibers, 0, 0, width, height)
    context.globalAlpha = 1
    data.fibers.close()
  }
  const bitmap = compose.transferToImageBitmap()
  self.postMessage({ id: data.id, bitmap }, { transfer: [bitmap] })
}
