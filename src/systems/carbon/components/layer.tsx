import { Layer, TextInput } from '@carbon/react'
import type { ComponentProps, ReactNode } from 'react'
import { line, propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const Box = ({ n, children }: { n: number; children?: ReactNode }) => (
  <div style={{ background: n ? 'var(--cds-layer)' : 'var(--cds-background)', padding: 12, border: '1px dashed var(--cds-border-subtle)' }}>
    <TextInput id={`layer-${n}`} labelText={n ? `Camada ${n}` : 'Fundo'} />
    {children}
  </div>
)

const nest = (depth: number, n = 0): ReactNode => (
  <Box n={n}>{n < depth && <Layer style={{ marginBlockStart: 8 }}>{nest(depth, n + 1)}</Layer>}</Box>
)

const doc: ComponentDoc = {
  controls: [range('depth', 'Níveis de Layer', 2, [0, 3, 1], { prop: false })],
  Preview: ({ values }) => <div style={{ width: 340, textAlign: 'left' }}>{nest(Number(values.depth))}</div>,
  Usage: () => <Usage intro="Cada Layer sobe um degrau no modelo de camadas: os campos dentro dela trocam de cor sozinhos para não sumirem no fundo." tips={['No Carbon, a profundidade vem da cor, não de sombra.', 'São três níveis; o quarto repete o terceiro.']} />,
  code: (v) => {
    const d = Number(v.depth)
    const open = Array.from({ length: d }, (_, i) => line(`${'  '.repeat(i)}<Layer>`, 'depth'))
    const close = Array.from({ length: d }, (_, i) => line(`${'  '.repeat(d - 1 - i)}</Layer>`, 'depth'))
    return example({ imports: ['TextInput', ...(d ? ['Layer'] : [])], body: [...open, line(`${'  '.repeat(d)}<TextInput id="nome" labelText="Nome" />`), ...close] })
  },
  props: propTable<ComponentProps<typeof Layer>>()([
    { name: 'level', type: '0 | 1 | 2', default: 'o de fora + 1', description: 'Força o nível.' },
    { name: 'withBackground', type: 'boolean', default: 'false', description: 'Pinta o fundo da camada.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Elemento renderizado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
  ]),
}
export default doc
