// Atalhos para declarar os controles do painel lateral.
import type { Control, Option } from './types'

interface Extra {
  prop?: string | false
  hint?: string
}

/** `valor` ou `[valor, rótulo, explicação]`. */
export type Choice = string | [string, string?, string?]

const options = (list: Choice[]): Option[] =>
  list.map((o) => (typeof o === 'string' ? { value: o } : { value: o[0], label: o[1], hint: o[2] }))

/** Amostras clicáveis: `{ valor: explicação }`. */
export const variant = (key: string, label: string, fallback: string, hints: Record<string, string>, extra: Extra = {}): Control => ({
  type: 'variant',
  key,
  label,
  default: fallback,
  options: Object.entries(hints).map(([value, hint]) => ({ value, hint })),
  ...extra,
})

export const choice = (key: string, label: string, fallback: string, list: Choice[], extra: Extra = {}): Control => ({
  type: 'choice',
  key,
  label,
  default: fallback,
  options: options(list),
  ...extra,
})

export const select = (key: string, label: string, fallback: string, list: Choice[], extra: Extra = {}): Control => ({
  type: 'select',
  key,
  label,
  default: fallback,
  options: options(list),
  ...extra,
})

export const bool = (key: string, label: string, fallback = false, extra: Extra = {}): Control => ({
  type: 'boolean',
  key,
  label,
  default: fallback,
  ...extra,
})

export const txt = (key: string, label: string, fallback: string, extra: Extra = {}): Control => ({
  type: 'text',
  key,
  label,
  default: fallback,
  ...extra,
})

export const range = (key: string, label: string, fallback: number, [min, max, step]: [number, number, number], extra: Extra = {}): Control => ({
  type: 'range',
  key,
  label,
  default: fallback,
  min,
  max,
  step,
  ...extra,
})

export const PMG: Choice[] = [
  ['small', 'P'],
  ['medium', 'M'],
  ['large', 'G'],
]
