import { example as base } from '../code'
import type { CodeLine } from '../types'

export const example = (options: Omit<Parameters<typeof base>[0], 'from'>) => base({ ...options, from: '@carbon/react' })

export const icons = (key: string, on: unknown, ...names: string[]): CodeLine | false =>
  !!on && { key, text: `import { ${names.join(', ')} } from '@carbon/icons-react'` }
