import { useReducer } from 'react'

export type Snap = 'max' | 'left' | 'right' | 'tl' | 'tr' | 'bl' | 'br' | null
export type Rect = { x: number; y: number; w: number; h: number }
export type Target =
  | { kind: 'folder'; systemId: string }
  | { kind: 'component'; systemId: string; componentId: string }

export interface Win {
  id: string
  target: Target
  rect: Rect
  snap: Snap
  minimized: boolean
  z: number
}

type Action =
  | { type: 'open'; target: Target }
  | { type: 'close' | 'focus' | 'minimize' | 'toggleMax'; id: string }
  | { type: 'place'; id: string; rect: Rect; snap: Snap }
  | { type: 'showDesktop' }

export const windowId = (t: Target) =>
  t.kind === 'folder' ? t.systemId : `${t.systemId}/${t.componentId}`

function initialRect(kind: Target['kind'], count: number): Rect {
  const [w, h] = kind === 'folder' ? [660, 500] : [900, 640]
  const width = Math.min(w, window.innerWidth - 24)
  // Espaço ocupado pelo painel flutuante, com respiro.
  const panel = 62
  const height = Math.min(h, window.innerHeight - panel - 8)
  const offset = (count % 6) * 30
  return {
    x: Math.max(12, Math.min((window.innerWidth - width) / 2 + offset, window.innerWidth - width - 12)),
    y: Math.max(8, Math.min(40 + offset, window.innerHeight - height - panel)),
    w: width,
    h: height,
  }
}

const topZ = (wins: Win[]) => wins.reduce((max, w) => Math.max(max, w.z), 0)

function reducer(wins: Win[], action: Action): Win[] {
  const patch = (id: string, change: (w: Win) => Partial<Win>) =>
    wins.map((w) => (w.id === id ? { ...w, ...change(w) } : w))
  const front = () => ({ z: topZ(wins) + 1, minimized: false })

  switch (action.type) {
    case 'open': {
      const id = windowId(action.target)
      if (wins.some((w) => w.id === id)) return patch(id, front)
      const rect = initialRect(action.target.kind, wins.length)
      return [...wins, { id, target: action.target, rect, snap: null, ...front() }]
    }
    case 'close':
      return wins.filter((w) => w.id !== action.id)
    case 'focus':
      return patch(action.id, front)
    case 'minimize':
      return patch(action.id, () => ({ minimized: true }))
    case 'toggleMax':
      return patch(action.id, (w) => ({ ...front(), snap: w.snap === 'max' ? null : 'max' }))
    case 'place':
      return patch(action.id, () => ({ rect: action.rect, snap: action.snap }))
    case 'showDesktop':
      return wins.map((w) => ({ ...w, minimized: true }))
  }
}

export function useWindows() {
  const [windows, dispatch] = useReducer(reducer, [])
  const active = windows
    .filter((w) => !w.minimized)
    .reduce<Win | undefined>((top, w) => (!top || w.z > top.z ? w : top), undefined)
  return { windows, active, dispatch }
}

export type Dispatch = ReturnType<typeof useWindows>['dispatch']
