import { example as base, line } from '../code'
import type { CodeLine } from '../types'

export const example = (options: Omit<Parameters<typeof base>[0], 'from'>) => base({ ...options, from: '@govbr-ds/react-components' })

/** Para o que não tem componente React: o HTML com as classes do GOV.BR, escrito linha a linha. */
export const markup = (...lines: (string | [string, string] | false)[]): CodeLine[] =>
  lines.filter((l) => l !== false).map((l) => (Array.isArray(l) ? line(l[0], l[1]) : line(l)))
