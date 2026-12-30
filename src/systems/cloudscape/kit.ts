import { example as base, line } from '../code'
import { bool, txt } from '../controls'
import type { CodeLine, Values } from '../types'

/** Componentes que vêm de outro pacote, não de @cloudscape-design/components. */
const packages: Record<string, string> = {
  Avatar: 'chat-components',
  ChatBubble: 'chat-components',
  LoadingBar: 'chat-components',
  SupportPromptGroup: 'chat-components',
  CodeView: 'code-view',
  Board: 'board-components',
  BoardItem: 'board-components',
  ItemsPalette: 'board-components',
}

const kebab = (name: string) => name.replace(/^S3/, 'S3-').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

export const importLine = (name: string) => line(`import ${name} from '@cloudscape-design/${packages[name] ?? 'components'}/${kebab(name)}'`)

type Source = CodeLine | string | false

interface Options {
  /** Componentes; cada um vira um import do seu caminho. */
  imports: string[]
  extraImports?: Source[]
  setup?: Source[]
  body: Source[]
}

export const lines = (list: Source[]) => list.filter((l) => l !== false).map((l) => (typeof l === 'string' ? line(l) : l))

export function example({ imports, extraImports = [], setup = [], body }: Options): CodeLine[] {
  return base({
    imports: [],
    extraImports: [...imports.map(importLine), ...lines(extraImports)],
    setup: lines(setup),
    body: lines(body),
  })
}

export const useStateImport = "import { useState } from 'react'"

/** Linhas de um fragmento. */
export const fragment = (children: CodeLine[]): CodeLine[] => [line('<>'), ...children.map((l) => ({ ...l, text: `  ${l.text}` })), line('</>')]

/** Uma linha marcada com o controle que a gerou, presente só quando `on`. */
export const on = (key: string, when: unknown, text: string): CodeLine | false => !!when && { key, text }

/** Texto de um controle, ou nada se vazio (os exemplos do "Quando usar" passam só parte dos valores). */
export const opt = (value: unknown) => (value ? String(value) : undefined)

/** Controles comuns aos campos, que no Cloudscape ficam dentro de um FormField. */
export const fieldControls = (label: string, description = '') => [
  txt('fieldLabel', 'Rótulo', label, { prop: 'label' }),
  txt('description', 'Descrição', description),
  txt('errorText', 'Mensagem de erro', '', { hint: 'Preenchida, marca o campo como inválido.' }),
  bool('disabled', 'Desativado'),
]

/** Atributos do FormField a partir dos controles comuns. */
export const fieldProps = (v: Values) => ({
  label: opt(v.fieldLabel),
  description: opt(v.description),
  errorText: opt(v.errorText),
})

/** O trecho do campo envolvido por um FormField. */
export function inField(v: Values, control: CodeLine[]): CodeLine[] {
  const attr = (key: string, name: string): CodeLine | false => !!v[key] && { key, text: `  ${name}={${JSON.stringify(v[key])}}` }
  return lines([line('<FormField'), attr('fieldLabel', 'label'), attr('description', 'description'), attr('errorText', 'errorText'), line('>'), ...control.map((l) => ({ ...l, text: `  ${l.text}` })), line('</FormField>')])
}
