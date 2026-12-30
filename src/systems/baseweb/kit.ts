import { example as base, line } from '../code'

/** Cada componente do Base Web é importado da própria pasta: baseui/<dir>. */
export const example = ({ from, ...options }: Parameters<typeof base>[0] & { from: string }) => base({ from: `baseui/${from}`, ...options })

export const from = (dir: string, names: string) => line(`import { ${names} } from 'baseui/${dir}'`)

export const useStateImport = line("import { useState } from 'react'")

/** `const [value, setValue] = useState(inicial)` */
export const state = (name: string, initial: string, type?: string) =>
  line(`const [${name}, set${name[0].toUpperCase()}${name.slice(1)}] = useState${type ? `<${type}>` : ''}(${initial})`)

/** Controles de validação comuns aos campos. */
export const status = (value: unknown) => ({ error: value === 'error', positive: value === 'positive' })
