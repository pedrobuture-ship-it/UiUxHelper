import { findComponent, systems } from '../systems/registry'
import { desktopArea, half, type Split } from './snap'
import type { Target, Win } from './useWindows'

/** As janelas abertas, guardadas no navegador para voltarem ao recarregar. */
export interface Session {
  wins: Win[]
  split: Split
}

const key = 'tillingbuture:janelas'
const snaps = ['max', 'left', 'right', 'top', 'bottom', 'tl', 'tr', 'bl', 'br']

const isTarget = (t: Target | undefined): t is Target =>
  t?.kind === 'home' ||
  t?.kind === 'licenses' ||
  (t?.kind === 'folder' && systems.some((s) => s.id === t.systemId)) ||
  (t?.kind === 'component' && !!findComponent(t.systemId, t.componentId))

const targets = (list: unknown) => (Array.isArray(list) ? list.filter(isTarget) : [])

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max))

/** O que está guardado pode ser de outra tela, de uma versão antiga ou ter sido mexido. */
export function loadSession(): Session | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (!Array.isArray(saved?.wins)) return null
    const ids = new Set<string>()
    const wins = (saved.wins as Win[]).flatMap((win): Win[] => {
      const { x, y, w, h } = win?.rect ?? {}
      if (typeof win?.id !== 'string' || ids.has(win.id) || !isTarget(win.target) || ![x, y, w, h, win.z].every(Number.isFinite)) return []
      ids.add(win.id)
      const area = desktopArea()
      const width = clamp(w, 340, area.w)
      const height = clamp(h, 240, area.h)
      return [
        {
          id: win.id,
          target: win.target,
          // A tela pode ter encolhido: a janela não volta para fora dela.
          rect: { x: clamp(x, 80 - width, area.w - 80), y: clamp(y, 0, area.h - 100), w: width, h: height },
          snap: snaps.includes(win.snap as string) ? win.snap : null,
          minimized: win.minimized === true,
          z: win.z,
          back: targets(win.back),
          forward: targets(win.forward),
        },
      ]
    })
    const inside = (n: unknown) => typeof n === 'number' && n > 0 && n < 1
    return { wins, split: inside(saved.split?.x) && inside(saved.split?.y) ? { x: saved.split.x, y: saved.split.y } : half }
  } catch {
    return null
  }
}

export function saveSession(session: Session) {
  try {
    localStorage.setItem(key, JSON.stringify(session))
  } catch {
    // sem armazenamento, só não volta depois de recarregar
  }
}
