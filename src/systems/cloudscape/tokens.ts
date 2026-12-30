import data from '@cloudscape-design/design-tokens/index-visual-refresh.json'

const tokens = data.tokens as unknown as Record<string, { $value: string | Record<string, string> }>

/**
 * Valores dos tokens, lidos do pacote: as páginas mostram o que está instalado, sem copiar números à mão.
 * `mode` escolhe entre claro/escuro, confortável/compacto ou movimento ligado/desligado.
 */
export function token(name: string, mode: 'light' | 'dark' | 'comfortable' | 'compact' | 'default' | 'disabled' = 'light'): string {
  const value = tokens[name]?.$value
  if (value === undefined) return '—'
  return typeof value === 'string' ? value : (value[mode] ?? Object.values(value)[0])
}

/** `color-background-layout-main` → `colorBackgroundLayoutMain`, o nome em JavaScript. */
export const jsName = (name: string) => name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())

export const tokenNames = Object.keys(tokens)
