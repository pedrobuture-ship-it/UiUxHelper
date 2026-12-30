// Dados e peças comuns dos exemplos de gráfico.
import type { ReactNode } from 'react'
import { select } from '../controls'
import { line } from '../code'
import type { CodeLine, Values } from '../types'

export const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']
const values = [
  [3, 5, 4, 7, 6, 8],
  [2, 3, 5, 4, 5, 6],
  [1, 2, 2, 3, 4, 3],
  [2, 1, 3, 2, 2, 4],
]
export const seriesNames = ['api', 'web', 'filas', 'busca']

export const series = (count: number) => values.slice(0, count).map((v, i) => ({ name: seriesNames[i], data: v.map((y, m) => ({ name: seriesNames[i], x: months[m], y })) }))

export const shares = [
  { x: 'api', y: 45 },
  { x: 'web', y: 30 },
  { x: 'filas', y: 15 },
  { x: 'busca', y: 10 },
]

export const colorControlFrom = (fallback: string) => select('themeColor', 'Paleta', fallback, [
  ['multiOrdered', 'Várias, ordenada'],
  ['multiUnordered', 'Várias, sem ordem'],
  ['blue', 'Azul'],
  ['green', 'Verde'],
  ['teal', 'Verde-água'],
  ['purple', 'Roxo'],
  ['yellow', 'Amarelo'],
  ['orange', 'Laranja'],
  ['gray', 'Cinza'],
], { prop: 'themeColor' })

export const colorControl = colorControlFrom('multiOrdered')

export const palette = (v: Values) => String(v.themeColor ?? 'multiOrdered')

/** O Victory desenha em SVG com proporção fixa: a caixa limita a largura. */
export const Box = ({ children, width = 450, height }: { children: ReactNode; width?: number; height?: number }) => (
  <div className="ptf-chart" style={{ width: '100%', maxWidth: width, height }}>
    {children}
  </div>
)

export const chartImport = (...names: string[]): CodeLine => line(`import { ${names.join(', ')} } from '@patternfly/react-charts/victory'`)

/** Exemplo de código de gráfico: imports do pacote de gráficos e o corpo. */
export const chartExample = (imports: string[], setup: CodeLine[], body: CodeLine[]): CodeLine[] => [
  chartImport(...imports),
  line(''),
  ...setup,
  ...(setup.length ? [line('')] : []),
  line('export function Example() {'),
  line('  return ('),
  ...body.map((l) => ({ ...l, text: `    ${l.text}` })),
  line('  )'),
  line('}'),
]
