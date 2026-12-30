import { useState } from 'react'
import { NotificationBadge, type NotificationBadgeProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [expanded, setExpanded] = useState(false)
  const count = values.showCount ? Number(values.count) : undefined
  return (
    <NotificationBadge
      variant={values.variant as NotificationBadgeProps['variant']}
      count={count}
      isExpanded={expanded}
      onClick={() => setExpanded(!expanded)}
      aria-label={`Notificações${count ? `, ${count}` : ''}`}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Estado', 'unread', [['read', 'Tudo lido'], ['unread', 'Há não lidas'], ['attention', 'Atenção'], ['plain', 'Neutro']], { prop: 'variant' }),
    bool('showCount', 'Mostrar a quantidade', true, { prop: 'count' }),
    range('count', 'Quantidade', 3, [0, 99, 1], { prop: 'count' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O sino da faixa do topo, que <b>avisa de notificações</b> e abre a gaveta delas.
        </>
      }
      sections={[
        {
          title: 'Atenção',
          good: { caption: 'O estado de atenção fica para erros críticos e raros.', node: <Demo values={{ variant: 'attention', showCount: true, count: 1 }} /> },
          bad: { caption: 'Sempre alarmado, ninguém mais olha. Nada lido = use o estado comum.', node: <Demo values={{ variant: 'attention', showCount: true, count: 87 }} /> },
        },
      ]}
      tips={['Onde há gaveta de notificações, há o sino.', 'Mostre “não lidas” só se der para marcar como lida.', 'A quantidade é a da gaveta.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['NotificationBadge'],
      body: jsx('NotificationBadge', [
        { text: `variant="${v.variant}"`, key: 'variant' },
        !!v.showCount && { text: `count={${v.count}}`, key: 'count' },
        { text: 'aria-label="Notificações"' },
        { text: 'onClick={() => {}}' },
      ]),
    }),
  props: propTable<NotificationBadgeProps>()([
    { name: 'variant', type: "'read' | 'unread' | 'attention' | 'plain'", default: "'read'", description: 'Estado.' },
    { name: 'count', type: 'number', default: '0', description: 'Quantidade ao lado do sino.' },
    { name: 'isExpanded', type: 'boolean', default: 'false', description: 'A gaveta está aberta.' },
    { name: 'shouldNotify', type: 'boolean', default: 'false', description: 'Anima o sino quando chega algo.' },
    { name: 'attentionIcon', type: 'ReactNode', default: '—', description: 'Ícone do estado de atenção.' },
  ]),
}

export default doc
