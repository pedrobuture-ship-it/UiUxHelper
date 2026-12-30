// Ajudantes das páginas de componente: o código de exemplo com os imports do React Spectrum e os controles de campo.
import { example as base, line, str, text } from '../code'
import { bool, choice, txt } from '../controls'
import type { CodeLine, Values } from '../types'

type Entry = CodeLine | string | false

interface Options {
  /** Nomes importados de @react-spectrum/s2. */
  imports?: string[]
  /** Nomes importados de @react-spectrum/ai. */
  ai?: string[]
  /** Ícones: cada um vem de @react-spectrum/s2/icons/<nome>. */
  icons?: (string | false)[]
  /** Ilustrações: cada uma vem de @react-spectrum/s2/illustrations/linear/<nome>. */
  illustrations?: (string | false)[]
  extraImports?: Entry[]
  setup?: Entry[]
  body: Entry[]
}

const lines = (list: Entry[]) => list.filter((l) => l !== false).map((l) => (typeof l === 'string' ? line(l) : l))

const styleImport = "import { style } from '@react-spectrum/s2/style' with { type: 'macro' }"

export function example({ imports = [], ai = [], icons = [], illustrations = [], extraImports = [], setup = [], body }: Options): CodeLine[] {
  const rest = [...lines(setup), ...lines(body)]
  const named = (names: string[], from: string) => (names.length ? [`import { ${names.join(', ')} } from '${from}'`] : [])
  const each = (names: (string | false)[], folder: string) => names.filter((n) => n !== false).map((n) => `import ${n} from '${folder}/${n}'`)
  return base({
    imports: [],
    extraImports: lines([
      ...named(ai, '@react-spectrum/ai'),
      ...named(imports, '@react-spectrum/s2'),
      ...each(icons, '@react-spectrum/s2/icons'),
      ...each(illustrations, '@react-spectrum/s2/illustrations/linear'),
      // A macro `style` é importada sempre que o trecho a usa.
      rest.some((l) => /\bstyle\(\{/.test(l.text)) && styleImport,
      ...extraImports,
    ]),
    setup: lines(setup),
    body: lines(body),
  })
}

/** `<Tag>texto</Tag>` numa linha, com o texto escapado quando preciso. */
export const element = (tag: string, key: string, value: unknown, attrs = ''): CodeLine => ({ key, text: `<${tag}${attrs}>${text(key, value).text}</${tag}>` })

export const useStateImport = "import { useState } from 'react'"

export type Size = 'S' | 'M' | 'L' | 'XL'

export const sizes = (hint?: string, fallback: Size = 'M') =>
  choice(
    'size',
    'Tamanho',
    fallback,
    [
      ['S', 'P'],
      ['M', 'M'],
      ['L', 'G'],
      ['XL', 'GG'],
    ],
    { hint },
  )

export const sizeDoc = { name: 'size' as const, type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho do componente.' }

/** Controles comuns aos campos: rótulo, ajuda, obrigatoriedade, erro, posição do rótulo, tamanho e desativado. */
export const fieldControls = (label: string, description = '') => [
  txt('label', 'Rótulo', label),
  txt('description', 'Texto de ajuda', description),
  choice('required', 'Obrigatório', '', [
    ['', 'Não'],
    ['icon', 'Asterisco', 'Marca o campo com um asterisco.'],
    ['label', 'Texto', 'Escreve que é obrigatório; nos demais, que é opcional.'],
  ], { prop: 'necessityIndicator' }),
  bool('isInvalid', 'Com erro'),
  txt('errorMessage', 'Mensagem de erro', 'Corrija este campo.', { hint: 'Só aparece com o erro ligado. Diga como resolver.' }),
  choice('labelPosition', 'Posição do rótulo', 'top', [
    ['top', 'Acima'],
    ['side', 'Ao lado'],
  ]),
  sizes(),
  bool('isDisabled', 'Desativado'),
]

export const fieldProps = (v: Values) => ({
  label: String(v.label) || undefined,
  'aria-label': String(v.label) ? undefined : 'Campo sem rótulo visível',
  description: String(v.description) || undefined,
  isRequired: v.required ? true : undefined,
  necessityIndicator: (v.required || undefined) as 'icon' | 'label' | undefined,
  isInvalid: v.isInvalid as boolean,
  errorMessage: String(v.errorMessage),
  labelPosition: v.labelPosition as 'top' | 'side',
  size: v.size as Size,
  isDisabled: v.isDisabled as boolean,
})

const attr = (key: string, on: unknown, text: string): CodeLine | false => !!on && { key, text }
export const fieldLines = (v: Values): (CodeLine | false)[] => [
  v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Campo sem rótulo visível"' },
  str('description', v.description, ''),
  attr('required', v.required, 'isRequired'),
  attr('required', v.required === 'label', 'necessityIndicator="label"'),
  attr('isInvalid', v.isInvalid, 'isInvalid'),
  !!v.isInvalid && str('errorMessage', v.errorMessage),
  attr('labelPosition', v.labelPosition === 'side', 'labelPosition="side"'),
  attr('size', v.size !== 'M', `size="${v.size}"`),
  attr('isDisabled', v.isDisabled, 'isDisabled'),
]

export const fieldDocs = [
  { name: 'label' as const, type: 'ReactNode', default: '—', description: 'Rótulo do campo. Sem ele, dê um aria-label.' },
  { name: 'description' as const, type: 'ReactNode', default: '—', description: 'Texto de ajuda abaixo do campo.' },
  { name: 'isRequired' as const, type: 'boolean', default: 'false', description: 'Exige preenchimento no envio do formulário.' },
  { name: 'necessityIndicator' as const, type: "'icon' | 'label'", default: "'icon'", description: 'Como marcar o que é obrigatório: asterisco ou texto.' },
  { name: 'isInvalid' as const, type: 'boolean', default: 'false', description: 'Mostra o campo com erro.' },
  { name: 'errorMessage' as const, type: 'ReactNode | (validation) => ReactNode', default: '—', description: 'Mensagem exibida no erro, no lugar da ajuda.' },
  { name: 'labelPosition' as const, type: "'top' | 'side'", default: "'top'", description: 'Onde fica o rótulo.' },
  { name: 'size' as const, type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho do campo.' },
  { name: 'isDisabled' as const, type: 'boolean', default: 'false', description: 'Desativa o campo.' },
]

/** Controles sem o tamanho ou outra chave que o componente não tem. */
export const without = <T extends { key: string }>(list: T[], ...keys: string[]) => list.filter((c) => !keys.includes(c.key))

/** O React Aria avisa quando um campo ganha ou perde o rótulo já montado; a chave remonta a prévia. */
export const labelKey = (v: Values) => (v.label ? 'com-rotulo' : 'sem-rotulo')
