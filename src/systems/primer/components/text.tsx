import { Text } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Text>

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Última alteração há 3 dias', { prop: 'children' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    choice('weight', 'Peso', 'normal', [['light', 'Leve'], ['normal', 'Normal'], ['medium', 'Médio'], ['semibold', 'Forte']]),
  ],
  Preview: ({ values }) => (
    <Text size={values.size as Props['size']} weight={values.weight as Props['weight']}>
      {String(values.label)}
    </Text>
  ),
  Usage: () => <Usage intro="Texto com os tamanhos e pesos do sistema, para não inventar valores." tips={['Para títulos use Heading, que entra na estrutura da página.', 'Prefira o peso à cor para dar ênfase.']} />,
  code: (v) =>
    example({
      imports: ['Text'],
      body: jsx('Text', [str('size', v.size, 'medium'), str('weight', v.weight, 'normal')], [text('label', v.label)]),
    }),
  props: propTable<Props>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: '—', description: 'Tamanho do corpo.' },
    { name: 'weight', type: "'light' | 'normal' | 'medium' | 'semibold'", default: '—', description: 'Peso.' },
    { name: 'whiteSpace', type: "'normal' | 'nowrap' | 'pre' | …", default: '—', description: 'Quebra de linha.' },
    { name: 'as', type: 'elemento', default: "'span'", description: 'A tag gerada.' },
  ]),
}
export default doc
