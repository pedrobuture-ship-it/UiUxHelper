import { StateLabel } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, propTable, str, text } from '../../code'
import { choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof StateLabel>

const states: [string, string][] = [
  ['issueOpened', 'Aberta'], ['issueClosed', 'Fechada'], ['issueClosedNotPlanned', 'Não planejada'], ['issueDraft', 'Rascunho'],
  ['pullOpened', 'Aberto'], ['pullClosed', 'Fechado'], ['pullMerged', 'Mesclado'], ['pullQueued', 'Na fila'], ['draft', 'Rascunho'],
  ['alertOpened', 'Aberto'], ['alertFixed', 'Corrigido'], ['alertDismissed', 'Descartado'], ['archived', 'Arquivado'], ['unavailable', 'Indisponível'],
]
const caption = (status: unknown) => states.find(([value]) => value === status)![1]

const doc: ComponentDoc = {
  controls: [
    select('status', 'Estado', 'issueOpened', states.map(([value]) => value)),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M']]),
  ],
  Preview: ({ values }) => (
    <StateLabel status={values.status as Props['status']} size={values.size as Props['size']}>
      {caption(values.status)}
    </StateLabel>
  ),
  Usage: () => <Usage intro="O estado de uma issue, pull request ou alerta, com ícone e cor próprios." tips={['Use o status certo: ícone e cor vêm dele.', 'O texto continua sendo seu, na língua da interface.']} />,
  code: (v) =>
    example({
      imports: ['StateLabel'],
      body: jsx('StateLabel', [str('status', v.status), str('size', v.size, 'medium')], [text('status', caption(v.status))]),
    }),
  props: propTable<Props>()([
    { name: 'status', type: "'issueOpened' | 'pullMerged' | …", default: 'obrigatório', description: 'Define ícone e cor.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
  ]),
}
export default doc
