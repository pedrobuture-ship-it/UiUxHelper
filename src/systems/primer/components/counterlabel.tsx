import { CounterLabel } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, propTable, str, line } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof CounterLabel>

const doc: ComponentDoc = {
  controls: [
    range('value', 'Número', 12, [0, 999, 1], { prop: 'children' }),
    choice('variant', 'Variante', 'padrão', [['padrão', 'Padrão'], ['primary', 'Forte'], ['secondary', 'Suave']]),
  ],
  Preview: ({ values }) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      Pull requests
      <CounterLabel variant={values.variant === 'padrão' ? undefined : (values.variant as Props['variant'])}>{String(values.value)}</CounterLabel>
    </span>
  ),
  Usage: () => <Usage intro="Contagem ao lado de um nome, em abas, itens de menu e botões." tips={['Em um Button, prefira a prop count.', 'Abrevie números grandes: 1k, 2,3k.']} />,
  code: (v) =>
    example({
      imports: ['CounterLabel'],
      body: jsx('CounterLabel', [str('variant', v.variant, 'padrão')], [line(String(v.value), 'value')]),
    }),
  props: propTable<Props>()([
    { name: 'variant', type: "'primary' | 'secondary'", default: '—', description: 'Contraste do fundo.' },
    { name: 'children', type: 'number | string', default: '—', description: 'O número.' },
  ]),
}
export default doc
