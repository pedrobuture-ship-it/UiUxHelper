import { example as base, line } from '../code'
import { choice, select, type Choice } from '../controls'
import type { CodeLine } from '../types'

export const example = (options: Omit<Parameters<typeof base>[0], 'from'>) => base({ ...options, from: 'tdesign-react' })

/** Linha de import dos ícones, quando o exemplo usa algum. */
export const icons = (...names: (string | false)[]): CodeLine | false => {
  const used = [...new Set(names.filter((n): n is string => !!n))]
  return used.length > 0 && line(`import { ${used.join(', ')} } from 'tdesign-icons-react'`)
}

export const lines = (...content: (string | [string, string] | false)[]): CodeLine[] =>
  content.filter((l) => l !== false).map((l) => (Array.isArray(l) ? line(l[0], l[1]) : line(l)))

export const SIZES: Choice[] = [
  ['small', 'P', '24px, para tabelas e barras apertadas.'],
  ['medium', 'M', '32px, o padrão.'],
  ['large', 'G', '40px, para chamadas principais e toque.'],
]

export type Size = 'small' | 'medium' | 'large'
export type Theme = 'default' | 'primary' | 'success' | 'warning' | 'danger'

export const sizeControl = () => choice('size', 'Tamanho', 'medium', SIZES)

export const THEMES: Choice[] = [
  ['default', 'Padrão', 'Ação ou conteúdo neutro.'],
  ['primary', 'Marca', 'O que é principal na tela.'],
  ['success', 'Sucesso', 'Algo que deu certo ou conclui.'],
  ['warning', 'Alerta', 'Pede atenção antes de seguir.'],
  ['danger', 'Perigo', 'Apaga, cancela ou não tem volta.'],
]

export const themeControl = (fallback: Theme = 'default') => select('theme', 'Tema', fallback, THEMES)

export const statusControl = () =>
  select('status', 'Estado', 'default', [
    ['default', 'Normal'],
    ['success', 'Sucesso', 'O valor foi aceito.'],
    ['warning', 'Alerta', 'O valor é aceito, mas vale conferir.'],
    ['error', 'Erro', 'O valor não passa: diga o motivo junto do campo.'],
  ])

export type Status = 'default' | 'success' | 'warning' | 'error'

export const sizeDoc = { name: 'size' as const, type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura do controle.' }
export const statusDoc = { name: 'status' as const, type: "'default' | 'success' | 'warning' | 'error'", default: '—', description: 'Cor de validação da borda.' }
export const disabledDoc = { name: 'disabled' as const, type: 'boolean', default: 'false', description: 'Impede a interação.' }
