import { Label } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Label>

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Cor', 'default', { default: 'Neutra.', primary: 'Neutra com borda forte.', secondary: 'Neutra e discreta.', accent: 'Destaque informativo.', success: 'Positivo.', attention: 'Pede atenção.', severe: 'Mais grave que atenção.', danger: 'Erro ou risco.', done: 'Concluído.', sponsors: 'Patrocínio.' }),
    txt('label', 'Texto', 'Público', { prop: 'children' }),
    choice('size', 'Tamanho', 'small', [['small', 'P'], ['large', 'G']]),
  ],
  Preview: ({ values }) => (
    <Label variant={values.variant as Props['variant']} size={values.size as Props['size']}>
      {String(values.label)}
    </Label>
  ),
  Sample: ({ option }) => <Label variant={option as Props['variant']}>Rótulo</Label>,
  Usage: () => <Usage intro="Um rótulo curto de metadado: visibilidade, estado, categoria." tips={['A cor reforça; o texto precisa explicar sozinho.', 'Para estado de issue ou pull request, use StateLabel.', 'Para algo que se remove ou clica, use Token.']} />,
  code: (v) =>
    example({
      imports: ['Label'],
      body: jsx('Label', [str('variant', v.variant, 'default'), str('size', v.size, 'small')], [text('label', v.label)]),
    }),
  props: propTable<Props>()([
    { name: 'variant', type: "'default' | 'primary' | 'secondary' | 'accent' | 'success' | …", default: "'default'", description: 'Cor por papel.' },
    { name: 'size', type: "'small' | 'large'", default: "'small'", description: 'Altura.' },
  ]),
}
export default doc
