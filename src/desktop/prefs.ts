import { useSyncExternalStore } from 'react'

export const wallpapers = [
  { id: 'diagonais', name: 'Diagonais' },
  { id: 'serra', name: 'Serra' },
  { id: 'preto', name: 'Preto' },
] as const

export const iconSizes = ['small', 'medium', 'large'] as const

/** Escolhas de cada visitante, guardadas só no navegador dele. */
export interface Prefs {
  dark: boolean
  favorites: string[]
  wallpaper: (typeof wallpapers)[number]['id']
  /** Coluna e linha de cada pasta que foi arrastada na área de trabalho. */
  positions: Record<string, [number, number]>
  iconSize: (typeof iconSizes)[number]
  view: 'grid' | 'list'
  sort: 'category' | 'name'
}

const key = 'tillingbuture'
const initial: Prefs = { dark: true, favorites: [], wallpaper: 'diagonais', positions: {}, iconSize: 'medium', view: 'grid', sort: 'category' }

/** O que está guardado pode ser de uma versão antiga ou ter sido mexido: cada campo é conferido. */
function load(): Prefs {
  let saved: Partial<Record<keyof Prefs, unknown>> = {}
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? '{}') ?? {}
  } catch {
    // sem armazenamento ou texto inválido: fica o padrão
  }
  const oneOf = <T extends string>(value: unknown, options: readonly T[], fallback: T) => (options.includes(value as T) ? (value as T) : fallback)
  const cell = (n: unknown) => Number.isInteger(n) && (n as number) >= 0
  return {
    dark: saved.dark !== false,
    favorites: Array.isArray(saved.favorites) ? saved.favorites.filter((f) => typeof f === 'string') : [],
    wallpaper: oneOf(saved.wallpaper, wallpapers.map((w) => w.id), initial.wallpaper),
    positions: Object.fromEntries(
      Object.entries((typeof saved.positions === 'object' && saved.positions) || {}).filter(([, p]) => Array.isArray(p) && p.length === 2 && p.every(cell)),
    ) as Prefs['positions'],
    iconSize: oneOf(saved.iconSize, iconSizes, initial.iconSize),
    view: oneOf(saved.view, ['grid', 'list'], initial.view),
    sort: oneOf(saved.sort, ['category', 'name'], initial.sort),
  }
}

let state = load()
const listeners = new Set<() => void>()

export const getPrefs = () => state

export function setPrefs(change: Partial<Prefs>) {
  state = { ...state, ...change }
  try {
    localStorage.setItem(key, JSON.stringify(state))
  } catch {
    // vale só até fechar a página
  }
  listeners.forEach((l) => l())
}

export const toggleFavorite = (id: string) =>
  setPrefs({ favorites: state.favorites.includes(id) ? state.favorites.filter((f) => f !== id) : [...state.favorites, id] })

export const usePrefs = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, getPrefs)
