// Valores dos tokens, lidos dos pacotes: os padrões do core com os do tema Neutral por cima.
import { tokenDefaults } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'

export const tokens: Record<string, string> = Object.fromEntries(
  Object.entries({ ...tokenDefaults, ...neutralTheme.tokens }).map(([name, value]) => [name, String(value)]),
)

/** O lado claro ou escuro de um `light-dark(a, b)`; outros valores voltam como estão. */
export function side(value: string, dark: boolean): string {
  if (!value.startsWith('light-dark(')) return value
  const inner = value.slice('light-dark('.length, -1)
  let depth = 0
  for (let i = 0; i < inner.length; i++) {
    if (inner[i] === '(') depth++
    else if (inner[i] === ')') depth--
    else if (inner[i] === ',' && !depth) return (dark ? inner.slice(i + 1) : inner.slice(0, i)).trim()
  }
  return value
}

/** Segue as referências `var(--x)` até o valor final. */
export function resolve(name: string, dark = false): string {
  const value = side(tokens[name] ?? '', dark)
  const reference = value.match(/^var\((--[\w-]+)\)$/)
  return reference ? resolve(reference[1], dark) : value
}

export const names = (prefix: string) => Object.keys(tokens).filter((n) => n.startsWith(prefix))
