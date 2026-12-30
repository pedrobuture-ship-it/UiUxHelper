import { example as base, line } from '../code'

/** Cada componente do Base Web é importado da própria pasta: baseui/<dir>. */
export const example = ({ from, ...options }: Parameters<typeof base>[0] & { from: string }) => base({ from: `baseui/${from}`, ...options })

export const from = (dir: string, names: string) => line(`import { ${names} } from 'baseui/${dir}'`)
