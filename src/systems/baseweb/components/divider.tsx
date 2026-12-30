import { SIZE, StyledDivider } from 'baseui/divider'
import { jsx, propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [choice('size', 'Força', 'cell', [['cell', 'Item', 'Entre linhas de uma lista.'], ['section', 'Seção'], ['module', 'Módulo', 'Entre blocos sem relação.']], { prop: '$size' })],
  Preview: ({ values }) => (
    <div style={{ width: 280 }}>
      <p>Corrida de ontem</p>
      <StyledDivider $size={SIZE[values.size as keyof typeof SIZE]} />
      <p>Corrida de hoje</p>
    </div>
  ),
  Usage: () => <Usage intro="Divisor separa grupos quando o espaço sozinho não basta." tips={['A espessura indica o quanto os blocos se distanciam.', 'Não use entre itens que já têm borda.']} />,
  code: (v) => example({ from: 'divider', imports: ['StyledDivider', 'SIZE'], body: jsx('StyledDivider', [{ key: 'size', text: `$size={SIZE.${v.size}}` }]) }),
  props: propTable<{ $size?: string }>()([{ name: '$size', type: "'cell' | 'section' | 'module'", default: "'cell'", description: 'Espessura.' }]),
}
export default doc
