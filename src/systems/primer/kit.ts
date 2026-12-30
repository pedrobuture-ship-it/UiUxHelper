import { example as base } from '../code'
import type { CodeLine } from '../types'

export const example = (options: Parameters<typeof base>[0]) => base({ from: '@primer/react', ...options })

export const icons = (key: string, on: unknown, ...names: string[]): CodeLine | false =>
  !!on && { key, text: `import { ${names.join(', ')} } from '@primer/octicons-react'` }
