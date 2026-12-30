import { example as base, line } from '../code'
import { select, txt } from '../controls'
import type { CodeLine } from '../types'

export const example = (options: Omit<Parameters<typeof base>[0], 'from'>) => base({ ...options, from: '@govbr-ds/react-components' })

/** Para o que não tem componente React: o HTML com as classes do GOV.BR, escrito linha a linha. */
export const markup = (...lines: (string | [string, string] | false)[]): CodeLine[] =>
  lines.filter((l) => l !== false).map((l) => (Array.isArray(l) ? line(l[0], l[1]) : line(l)))

export type Status = 'success' | 'danger' | 'info' | 'warning'

/** Controles de validação comuns aos campos. */
export const statusControls = [
  select('status', 'Estado', '', [
    ['', 'Normal'],
    ['success', 'Sucesso'],
    ['danger', 'Erro'],
    ['warning', 'Alerta'],
    ['info', 'Informação'],
  ]),
  txt('feedbackText', 'Mensagem do estado', '', { hint: 'Explica o que houve e como resolver.' }),
]

export const statusProps = (status: unknown, feedbackText: unknown) => ({
  status: (status || undefined) as Status | undefined,
  feedbackText: String(feedbackText) || undefined,
})

export const statusDocs = [
  { name: 'status' as const, type: "'success' | 'danger' | 'warning' | 'info'", default: '—', description: 'Estado de validação.' },
  { name: 'feedbackText' as const, type: 'string', default: '—', description: 'Mensagem abaixo do campo.' },
]
