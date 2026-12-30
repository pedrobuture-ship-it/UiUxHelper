import * as type from 'baseui/typography'
import type { ComponentType, ReactNode } from 'react'
import { jsx, propTable, text } from '../../code'
import { choice, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const sizes = ['XSmall', 'Small', 'Medium', 'Large']
type Text = ComponentType<{ children?: ReactNode; marginTop?: string; marginBottom?: string }>
const component = (family: unknown, size: unknown) => type[`${family}${size}` as keyof typeof type] as Text

const doc: ComponentDoc = {
  controls: [
    choice('family', 'Família', 'Heading', [['Display', 'Display', 'Vitrines e números grandes.'], ['Heading', 'Título'], ['Label', 'Rótulo', 'Texto de uma linha em controles.'], ['Paragraph', 'Parágrafo', 'Leitura corrida.']], { prop: false }),
    select('size', 'Tamanho', 'Medium', sizes, { prop: false }),
    txt('label', 'Texto', 'Para onde vamos?', { prop: 'children' }),
  ],
  Preview: ({ values }) => {
    const C = component(values.family, values.size)
    return (
      <div style={{ textAlign: 'center' }}>
        <C marginTop="0" marginBottom="0">{String(values.label)}</C>
      </div>
    )
  },
  Usage: () => <Usage intro="Os componentes de texto aplicam os estilos do tema. Escolha pela função: display, título, rótulo ou parágrafo." tips={['O tamanho visual não substitui o nível do título: use a prop as quando precisar de outro elemento.', 'Há versões Mono para números e código.']} />,
  code: (v) => {
    const name = `${v.family}${v.size}`
    return example({ from: 'typography', imports: [name], body: jsx(name, [], [text('label', v.label)]).map((l) => ({ ...l, key: l.key ?? 'size' })) })
  },
  props: propTable<{ children?: string; as?: string; color?: string }>()([
    { name: 'children', type: 'nó', default: '—', description: 'O texto.' },
    { name: 'as', type: 'string', default: 'depende', description: 'Elemento HTML.' },
    { name: 'color', type: 'string', default: 'contentPrimary', description: 'Cor do tema.' },
  ]),
}
export default doc
