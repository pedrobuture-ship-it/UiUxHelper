import { InlineMessage } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof InlineMessage>

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Estado', 'success', [['success', 'Sucesso'], ['warning', 'Atenção'], ['critical', 'Crítico'], ['unavailable', 'Indisponível']]),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
    txt('label', 'Texto', 'Alterações salvas', { prop: 'children' }),
  ],
  Preview: ({ values }) => (
    <InlineMessage variant={values.variant as Props['variant']} size={values.size as Props['size']}>
      {String(values.label)}
    </InlineMessage>
  ),
  Usage: () => <Usage intro="Uma mensagem curta, com ícone, ao lado de onde a ação aconteceu." tips={['Experimental: importe de @primer/react/experimental.', 'Perto do controle que a causou.', 'Para a página inteira, use Banner.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['InlineMessage'],
      body: jsx('InlineMessage', [str('variant', v.variant), str('size', v.size, 'medium')], [text('label', v.label)]),
    }),
  props: propTable<Props>()([
    { name: 'variant', type: "'success' | 'warning' | 'critical' | 'unavailable'", default: 'obrigatório', description: 'Estado.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'leadingVisual', type: 'ícone', default: 'do estado', description: 'Troca o ícone.' },
  ]),
}
export default doc
