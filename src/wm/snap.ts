import type { CSSProperties } from 'react'

/** Parte da área de trabalho onde uma janela encaixa (fora o maximizar). */
export type Zone = 'left' | 'right' | 'top' | 'bottom' | 'tl' | 'tr' | 'bl' | 'br'

/** O que sobra para as janelas: o painel flutuante fica à esquerda, ou embaixo em telas estreitas (ver styles.css). */
export const desktopArea = () =>
  window.innerWidth > 700 ? { w: window.innerWidth - 60, h: window.innerHeight } : { w: window.innerWidth, h: window.innerHeight - 54 }
export type Snap = 'max' | Zone | null

/** Posição das duas divisórias, de 0 a 1. Vale para todas as janelas encaixadas. */
export interface Split {
  x: number
  y: number
}
export const half: Split = { x: 0.5, y: 0.5 }

export const zoneNames: Record<Zone, string> = {
  left: 'esquerda', right: 'direita', top: 'em cima', bottom: 'embaixo',
  tl: 'canto superior esquerdo', tr: 'canto superior direito', bl: 'canto inferior esquerdo', br: 'canto inferior direito',
}

export interface Layout {
  id: string
  label: string
  split: Split
  zones: Zone[]
}

export const layouts: Layout[] = [
  { id: 'halves', label: 'Duas metades', split: half, zones: ['left', 'right'] },
  { id: 'thirds', label: 'Dois terços e um', split: { x: 2 / 3, y: 0.5 }, zones: ['left', 'right'] },
  { id: 'rows', label: 'Uma sobre a outra', split: half, zones: ['top', 'bottom'] },
  { id: 'quad', label: 'Quatro cantos', split: half, zones: ['tl', 'tr', 'bl', 'br'] },
]

/** Quartos da tela que cada encaixe ocupa: serve para saber o que está livre. */
export const cells: Record<Zone, readonly string[]> = {
  left: ['tl', 'bl'], right: ['tr', 'br'], top: ['tl', 'tr'], bottom: ['bl', 'br'],
  tl: ['tl'], tr: ['tr'], bl: ['bl'], br: ['br'],
}

export const overlaps = (a: Zone, b: Zone) => cells[a].some((c) => cells[b].includes(c))

/** O arranjo a que um encaixe solto (borda ou teclado) pertence. */
export const layoutOf = (zone: Zone) =>
  layouts.find((l) => l.id === (zone === 'left' || zone === 'right' ? 'halves' : zone === 'top' || zone === 'bottom' ? 'rows' : 'quad'))!

const percent = (n: number) => `${+(n * 100).toFixed(3)}%`

export function snapStyle(snap: Exclude<Snap, null>, split: Split = half): CSSProperties {
  const whole = { left: 0, width: 1, top: 0, height: 1 }
  if (snap !== 'max') {
    const sides = cells[snap]
    const onlyLeft = sides.every((c) => c.endsWith('l'))
    const onlyRight = sides.every((c) => c.endsWith('r'))
    const onlyTop = sides.every((c) => c.startsWith('t'))
    const onlyBottom = sides.every((c) => c.startsWith('b'))
    if (onlyLeft) whole.width = split.x
    if (onlyRight) Object.assign(whole, { left: split.x, width: 1 - split.x })
    if (onlyTop) whole.height = split.y
    if (onlyBottom) Object.assign(whole, { top: split.y, height: 1 - split.y })
  }
  return { left: percent(whole.left), top: percent(whole.top), width: percent(whole.width), height: percent(whole.height) }
}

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

/** Para onde a janela vai com uma seta, partindo de onde está. `'minimize'` some com ela. */
export function moveSnap(from: Snap, key: 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown'): Snap | 'minimize' {
  switch (key) {
    case 'ArrowLeft':
      return from === 'tr' ? 'tl' : from === 'br' ? 'bl' : 'left'
    case 'ArrowRight':
      return from === 'tl' ? 'tr' : from === 'bl' ? 'br' : 'right'
    case 'ArrowUp':
      return from === 'left' ? 'tl' : from === 'right' ? 'tr' : from === 'bl' ? 'left' : from === 'br' ? 'right' : from === 'bottom' ? null : 'max'
    case 'ArrowDown':
      return from === 'left' ? 'bl' : from === 'right' ? 'br' : from === 'tl' ? 'left' : from === 'tr' ? 'right' : from ? null : 'minimize'
  }
}
