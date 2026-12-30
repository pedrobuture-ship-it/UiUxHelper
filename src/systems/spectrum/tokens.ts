// Os valores das páginas de fundamentos saem direto do pacote de tokens do Spectrum, sem cópia à mão.
import data from '@adobe/spectrum-tokens/dist/json/variables.json'

interface Node {
  value?: string | number
  sets?: Record<string, Node>
}

const tokens = data as unknown as Record<string, Node>

export type Theme = 'light' | 'dark'
export type Scale = 'desktop' | 'mobile'

export const tokenNames = Object.keys(tokens)

/** Valor final de um token, já seguidas as variações de tema e de escala. */
export function token(name: string, theme: Theme = 'light', scale: Scale = 'desktop'): string {
  let node: Node | undefined = tokens[name]
  while (node?.sets) node = node.sets[theme] ?? node.sets[scale]
  return node?.value === undefined ? '—' : String(node.value)
}

export const px = (name: string, scale: Scale = 'desktop') => parseFloat(token(name, 'light', scale))

interface Layer {
  x: string
  y: string
  blur: string
  spread: string
  color: string
}

/** Uma sombra do Spectrum tem três camadas; devolve o valor pronto para box-shadow. */
export function shadow(name: string, theme: Theme) {
  const layers = (data as unknown as Record<string, { ref: Layer[] }>)[name].ref
  return layers.map((l) => `${l.x} ${l.y} ${l.blur} ${l.spread} ${token(l.color.slice(1, -1), theme)}`).join(', ')
}
