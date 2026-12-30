// Os valores dos design tokens, lidos do CSS do próprio pacote (sem o prefixo que o site põe nos seletores).
import css from 'tdesign-react/es/style/index.css?raw'

type Tokens = Record<string, string>

const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .map(([, selector, body]) => ({ selector: selector.trim(), body }))
  .filter((r) => r.selector.startsWith(':root'))

function read(filter: (selector: string) => boolean): Tokens {
  const tokens: Tokens = {}
  for (const { selector, body } of rules) {
    if (!filter(selector)) continue
    for (const [, name, value] of body.matchAll(/(--td-[\w-]+)\s*:\s*([^;]+)/g)) tokens[name] = value.trim()
  }
  return tokens
}

const light = read((s) => !s.includes('dark'))
const dark = { ...light, ...read((s) => s.includes('dark')) }

export const themes = (isDark: boolean) => (isDark ? dark : light)

/** Segue as referências `var(--…)` até chegar ao valor. */
export function resolve(tokens: Tokens, name: string): string {
  const value = tokens[name] ?? ''
  return value.replace(/var\((--td-[\w-]+)\)/g, (_, other: string) => resolve(tokens, other))
}
