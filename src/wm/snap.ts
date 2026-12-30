import type { CSSProperties } from 'react'
import type { Snap } from './useWindows'

const zones: Record<Exclude<Snap, null>, CSSProperties> = {
  max: { left: 0, top: 0, width: '100%', height: '100%' },
  left: { left: 0, top: 0, width: '50%', height: '100%' },
  right: { left: '50%', top: 0, width: '50%', height: '100%' },
  tl: { left: 0, top: 0, width: '50%', height: '50%' },
  tr: { left: '50%', top: 0, width: '50%', height: '50%' },
  bl: { left: 0, top: '50%', width: '50%', height: '50%' },
  br: { left: '50%', top: '50%', width: '50%', height: '50%' },
}

export const snapStyle = (snap: Exclude<Snap, null>) => zones[snap]

/** Zona de encaixe para a posição do ponteiro dentro da área de trabalho. */
export function snapAt(x: number, y: number, width: number, height: number): Snap {
  const edge = 12
  const corner = 80
  const left = x <= edge
  const right = x >= width - edge
  if (left || right) {
    if (y <= corner) return left ? 'tl' : 'tr'
    if (y >= height - corner) return left ? 'bl' : 'br'
    return left ? 'left' : 'right'
  }
  return y <= edge ? 'max' : null
}
