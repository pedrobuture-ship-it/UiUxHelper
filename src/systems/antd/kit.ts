import { example as base, line } from '../code'
import { choice, select, type Choice } from '../controls'
import type { CodeLine } from '../types'

export const example = (options: Omit<Parameters<typeof base>[0], 'from'>) => base({ ...options, from: 'antd' })

/** Linha de import dos ícones, quando o exemplo usa algum. */
export const icons = (...names: (string | false)[]): CodeLine | false => {
  const used = [...new Set(names.filter((n): n is string => !!n))]
  return used.length > 0 && line(`import { ${used.join(', ')} } from '@ant-design/icons'`)
}

export const lines = (...content: (string | [string, string] | false)[]): CodeLine[] =>
  content.filter((l) => l !== false).map((l) => (Array.isArray(l) ? line(l[0], l[1]) : line(l)))

export const SIZES: Choice[] = [
  ['small', 'P', '24px, para tabelas e barras apertadas.'],
  ['medium', 'M', '32px, o padrão.'],
  ['large', 'G', '40px, para chamadas principais e toque.'],
]

export type Size = 'small' | 'medium' | 'large'
export type Status = '' | 'error' | 'warning'
export type FieldVariant = 'outlined' | 'filled' | 'borderless' | 'underlined'

export const sizeControl = () => choice('size', 'Tamanho', 'medium', SIZES)

/** Para componentes em que o tamanho não segue a altura dos controles (24/32/40px). */
export const plainSizeControl = (initial: Size = 'medium') => choice('size', 'Tamanho', initial, [['small', 'P'], ['medium', 'M'], ['large', 'G']])

export const fieldVariant = () =>
  select('variant', 'Aparência', 'outlined', [
    ['outlined', 'Com borda', 'O padrão: o campo aparece bem em qualquer fundo.'],
    ['filled', 'Preenchido', 'Fundo cinza sem borda, para telas com muitos campos.'],
    ['borderless', 'Sem borda', 'Dentro de tabelas ou onde o contorno já existe.'],
    ['underlined', 'Sublinhado', 'Só a linha de baixo, em formulários enxutos.'],
  ])

export const statusControl = () =>
  choice('status', 'Validação', '', [
    ['', 'Normal'],
    ['warning', 'Alerta', 'O valor é aceito, mas vale conferir.'],
    ['error', 'Erro', 'O valor não passa: diga o motivo junto do campo.'],
  ])

export const statusDoc = { name: 'status' as const, type: "'error' | 'warning'", default: '—', description: 'Cor de validação da borda. Não mostra mensagem: use Form.Item para isso.' }
export const sizeDoc = { name: 'size' as const, type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura do controle.' }
export const variantDoc = { name: 'variant' as const, type: "'outlined' | 'filled' | 'borderless' | 'underlined'", default: "'outlined'", description: 'Aparência do campo.' }
export const disabledDoc = { name: 'disabled' as const, type: 'boolean', default: 'false', description: 'Impede a interação.' }
