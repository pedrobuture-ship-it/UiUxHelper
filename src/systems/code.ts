// Montagem do código de exemplo, linha a linha, para destacar o que mudou.
import type { CodeLine, PropDoc } from './types'

type Maybe = CodeLine | false

// Aspas, barra, quebra de linha e "&" não podem ir crus num atributo JSX.
const literal = (value: string) => (/["\\\n&]/.test(value) ? `{${JSON.stringify(value)}}` : `"${value}"`)

/** name="valor", omitido quando é o padrão. */
export const str = (key: string, value: unknown, fallback?: string, name = key): Maybe =>
  value !== fallback && { key, text: `${name}=${literal(String(value))}` }

/** name={1}, omitido quando é o padrão. */
export const num = (key: string, value: unknown, fallback?: number, name = key): Maybe =>
  Number(value) !== fallback && { key, text: `${name}={${Number(value)}}` }

/** Atributo booleano, presente só quando ligado. */
export const flag = (key: string, on: unknown, name = key): Maybe => !!on && { key, text: name }

/** Trecho livre, presente só quando `on`. */
export const raw = (key: string, on: unknown, text: string): Maybe => !!on && { key, text }

/** Texto como filho de um elemento. */
export const text = (key: string, value: unknown): CodeLine => {
  const s = String(value)
  return { key, text: !s || /[<>{}&]/.test(s) ? `{${JSON.stringify(s)}}` : s }
}

export const line = (content: string, key?: string): CodeLine => ({ text: content, key })

export const indent = (lines: CodeLine[], spaces = 2): CodeLine[] =>
  lines.map((l) => ({ ...l, text: l.text && ' '.repeat(spaces) + l.text }))

/** Um elemento JSX, com um atributo por linha. */
export function jsx(tag: string, attrs: Maybe[] = [], children?: CodeLine[]): CodeLine[] {
  const used = attrs.filter((a): a is CodeLine => !!a)
  const close = children ? '>' : ' />'
  const open = used.length
    ? [line(`<${tag}`), ...indent(used), line(close.trim())]
    : [line(`<${tag}${close}`)]
  return children ? [...open, ...indent(children), line(`</${tag}>`)] : open
}

interface Example {
  /** Pacote dos componentes. */
  from?: string
  /** Nomes importados dele. */
  imports: string[]
  /** Linhas de import além da principal. */
  extraImports?: Maybe[]
  /** Linhas antes do return. */
  setup?: CodeLine[]
  body: CodeLine[]
}

export function example({ from = '@fluentui/react-components', imports, extraImports = [], setup = [], body }: Example): CodeLine[] {
  return [
    ...(imports.length ? [line(`import { ${imports.join(', ')} } from '${from}'`)] : []),
    ...extraImports.filter((l): l is CodeLine => !!l),
    line(''),
    line('export function Example() {'),
    ...indent(setup),
    line('  return ('),
    ...indent(body, 4),
    line('  )'),
    line('}'),
  ]
}

export const iconImport = (key: string, on: unknown, ...names: string[]): Maybe =>
  !!on && { key, text: `import { ${names.join(', ')} } from '@fluentui/react-icons'` }

/** Tabela de props; o nome precisa existir no tipo do componente. */
export const propTable =
  <P>() =>
  (rows: (PropDoc & { name: keyof P & string })[]): PropDoc[] =>
    rows
