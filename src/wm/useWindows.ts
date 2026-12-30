import { useReducer } from 'react'
import { half, type Snap, type Split, type Zone } from './snap'

export type { Snap } from './snap'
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
  | { type: 'close' | 'closeOthers' | 'focus' | 'minimize' | 'toggleMax'; id: string }
  | { type: 'place'; id: string; rect: Rect; snap: Snap }
  /** Encaixa e traz para a frente. Sem `split`, mantém as divisórias se já houver outra janela encaixada. */
  | { type: 'snap'; id: string; snap: Snap; split?: Split }
  /** Abre (se preciso) e encaixa várias janelas de uma vez. */
  | { type: 'arrange'; items: { target: Target; snap: Zone }[] }
  | { type: 'split'; split: Partial<Split> }
  | { type: 'cycle' | 'showDesktop' }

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

interface State {
  wins: Win[]
  split: Split
}

/** A janela visível mais à frente. */
const activeOf = (wins: Win[]) =>
  wins.filter((w) => !w.minimized).reduce<Win | undefined>((top, w) => (!top || w.z > top.z ? w : top), undefined)

const topZ = (wins: Win[]) => wins.reduce((max, w) => Math.max(max, w.z), 0)

function open(wins: Win[], target: Target): Win[] {
  const id = windowId(target)
  const front = { z: topZ(wins) + 1, minimized: false }
  if (wins.some((w) => w.id === id)) return wins.map((w) => (w.id === id ? { ...w, ...front } : w))
  return [...wins, { id, target, rect: initialRect(target.kind, wins.length), snap: null, ...front }]
}

function reducer(state: State, action: Action): State {
  const { wins } = state
  const patch = (id: string, change: (w: Win) => Partial<Win>) => ({
    ...state,
    wins: wins.map((w) => (w.id === id ? { ...w, ...change(w) } : w)),
  })
  const front = () => ({ z: topZ(wins) + 1, minimized: false })

  switch (action.type) {
    case 'open':
      return { ...state, wins: open(wins, action.target) }
    case 'close':
      return { ...state, wins: wins.filter((w) => w.id !== action.id) }
    case 'closeOthers':
      return { ...state, wins: wins.filter((w) => w.id === action.id) }
    case 'focus':
      return patch(action.id, front)
    case 'minimize':
      return patch(action.id, () => ({ minimized: true }))
    case 'toggleMax':
      return patch(action.id, (w) => ({ ...front(), snap: w.snap === 'max' ? null : 'max' }))
    case 'place':
      return patch(action.id, () => ({ rect: action.rect, snap: action.snap }))
    case 'snap': {
      const others = wins.some((w) => w.id !== action.id && !w.minimized && w.snap && w.snap !== 'max')
      const split = action.split ?? (others ? state.split : half)
      return { ...patch(action.id, () => ({ ...front(), snap: action.snap })), split }
    }
    case 'arrange': {
      let next = wins
      for (const item of action.items) {
        const id = windowId(item.target)
        next = open(next, item.target).map((w) => (w.id === id ? { ...w, snap: item.snap } : w))
      }
      return { wins: next, split: half }
    }
    case 'split':
      return { ...state, split: { ...state.split, ...action.split } }
    case 'cycle': {
      // A que está há mais tempo para trás vem para a frente: apertando de novo, passa por todas.
      const active = activeOf(wins)
      const last = wins.reduce<Win | undefined>((low, w) => (w !== active && (!low || w.z < low.z) ? w : low), undefined)
      return last ? patch(last.id, front) : state
    }
    case 'showDesktop':
      return { ...state, wins: wins.map((w) => ({ ...w, minimized: true })) }
  }
}

export function useWindows() {
  const [{ wins: windows, split }, dispatch] = useReducer(reducer, { wins: [], split: half })
  return { windows, split, active: activeOf(windows), dispatch }
}

export type Dispatch = ReturnType<typeof useWindows>['dispatch']
