import { example as base, line } from '../code'
import type { CodeLine } from '../types'

export const example = (options: Omit<Parameters<typeof base>[0], 'from'>) => base({ ...options, from: '@patternfly/react-core' })

/** Valor de atributo JSX escrito à mão numa linha: entre chaves quando tem aspas, barra ou "&". */
export const attr = (value: unknown) => (/["\\\n&]/.test(String(value)) ? `{${JSON.stringify(value)}}` : `"${value}"`)

/** Linha de import dos ícones, quando o exemplo usa algum. */
export const icons = (...names: (string | false)[]): CodeLine | false => {
  const used = [...new Set(names.filter((n): n is string => !!n))]
  return used.length > 0 && line(`import { ${used.join(', ')} } from '@patternfly/react-icons'`)
}

export const importFrom = (from: string, ...names: string[]): CodeLine => line(`import { ${names.join(', ')} } from '${from}'`)

export const lines = (...content: (string | [string, string] | false)[]): CodeLine[] =>
  content.filter((l) => l !== false).map((l) => (Array.isArray(l) ? line(l[0], l[1]) : line(l)))

/** Estado declarado no corpo do exemplo. */
export const state = (name: string, initial: string): CodeLine => line(`const [${name}, set${name[0].toUpperCase()}${name.slice(1)}] = useState(${initial})`)

export const useStateImport = line("import { useState } from 'react'")
