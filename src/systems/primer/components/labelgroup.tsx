import { Label, LabelGroup } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof LabelGroup>
const topics = ['react', 'typescript', 'design', 'acessibilidade', 'ícones', 'tokens']

const doc: ComponentDoc = {
  controls: [
    choice('visible', 'Visíveis', '3', [['2'], ['3'], ['auto', 'Automático'], ['todos', 'Todos']], { prop: 'visibleChildCount' }),
    choice('overflow', 'Resto abre', 'overlay', [['overlay', 'Numa caixa'], ['inline', 'Na própria linha']], { prop: 'overflowStyle' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(300px, 100%)' }}>
      <LabelGroup
        key={`${values.visible}-${values.overflow}`}
        visibleChildCount={values.visible === 'todos' ? undefined : values.visible === 'auto' ? 'auto' : Number(values.visible)}
        overflowStyle={values.overflow as Props['overflowStyle']}
      >
        {topics.map((topic) => (
          <Label key={topic}>{topic}</Label>
        ))}
      </LabelGroup>
    </div>
  ),
  Usage: () => <Usage intro="Agrupa rótulos e esconde o excesso atrás de um +N." tips={['Coloque os rótulos mais importantes primeiro.']} />,
  code: (v) =>
    example({
      imports: ['Label', 'LabelGroup'],
      body: jsx('LabelGroup', [
        v.visible !== 'todos' && { key: 'visible', text: v.visible === 'auto' ? 'visibleChildCount="auto"' : `visibleChildCount={${v.visible}}` },
        str('overflow', v.overflow, 'overlay', 'overflowStyle'),
      ], topics.slice(0, 3).map((t) => line(`<Label>${t}</Label>`))),
    }),
  props: propTable<Props>()([
    { name: 'visibleChildCount', type: "number | 'auto'", default: 'todos', description: 'Quantos aparecem.' },
    { name: 'overflowStyle', type: "'overlay' | 'inline'", default: "'overlay'", description: 'Como mostrar o resto.' },
  ]),
}
export default doc
