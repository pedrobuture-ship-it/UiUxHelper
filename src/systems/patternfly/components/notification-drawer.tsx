import { useState } from 'react'
import { Button, NotificationDrawer, NotificationDrawerBody, NotificationDrawerHeader, NotificationDrawerList, NotificationDrawerListItem, NotificationDrawerListItemBody, NotificationDrawerListItemHeader, type NotificationDrawerProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

const all = [
  { variant: 'danger', title: 'Implantação falhou', body: 'pagamentos voltou para a versão anterior.', time: 'há 5 minutos' },
  { variant: 'warning', title: 'Disco quase cheio', body: 'O banco de relatórios está com 91% de uso.', time: 'há 40 minutos' },
  { variant: 'success', title: 'Cópia de segurança pronta', body: 'Guardada por 30 dias.', time: '12/03/2026, 02:00' },
  { variant: 'info', title: 'Novo membro', body: 'Carla entrou na equipe.', time: '11/03/2026, 16:20' },
] as const

function Demo({ values }: { values: Values }) {
  const [read, setRead] = useState<number[]>([])
  const list = all.slice(0, Number(values.count ?? 3))
  const unread = list.filter((_, i) => !read.includes(i)).length
  return (
    <div className="ptf-field" style={{ height: 320 }}>
      <NotificationDrawer>
        <NotificationDrawerHeader title="Notificações" count={unread} unreadText="não lidas">
          {!!values.actions && (
            <Button variant="link" isInline onClick={() => setRead(list.map((_, i) => i))}>
              Marcar tudo como lido
            </Button>
          )}
        </NotificationDrawerHeader>
        <NotificationDrawerBody>
          <NotificationDrawerList aria-label="Notificações recentes">
            {list.map((n, i) => (
              <NotificationDrawerListItem key={n.title} variant={n.variant} isRead={read.includes(i)} readStateScreenReaderText={read.includes(i) ? 'lida' : 'não lida'} onClick={() => setRead([...new Set([...read, i])])}>
                <NotificationDrawerListItemHeader variant={n.variant} title={n.title} srTitle="Aviso:" headingLevel="h3" />
                <NotificationDrawerListItemBody timestamp={values.time ? n.time : undefined}>{n.body}</NotificationDrawerListItemBody>
              </NotificationDrawerListItem>
            ))}
          </NotificationDrawerList>
        </NotificationDrawerBody>
      </NotificationDrawer>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('count', 'Notificações', 3, [1, 4, 1]),
    bool('time', 'Horários', true, { prop: 'timestamp' }),
    bool('actions', 'Marcar tudo como lido', true),
  ],
  Preview: ({ values }) => <Demo key={String(values.count)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um painel com o <b>histórico de avisos</b>, alcançável de qualquer tela.
        </>
      }
      sections={[
        {
          title: 'Horário',
          good: { caption: 'Relativo para o recente (menos de uma hora), data para o antigo.', node: <Demo values={{ count: 3, time: true }} /> },
          bad: { caption: 'Sem horário não se sabe se o problema é de agora.', node: <Demo values={{ count: 2 }} /> },
        },
      ]}
      tips={['Não é o único lugar para algo que exige ação imediata: aí cabe um diálogo.', 'Ao agrupar, poucas categorias (três ou quatro) e uma aberta por vez.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['NotificationDrawer', 'NotificationDrawerHeader', 'NotificationDrawerBody', 'NotificationDrawerList', 'NotificationDrawerListItem', 'NotificationDrawerListItemHeader', 'NotificationDrawerListItemBody', ...(v.actions ? ['Button'] : [])],
      extraImports: [useStateImport],
      setup: [state('read', 'false')],
      body: lines(
        ['<NotificationDrawer>', 'count'],
        '  <NotificationDrawerHeader title="Notificações" count={read ? 0 : 1} unreadText="não lidas">',
        !!v.actions && ['    <Button variant="link" isInline onClick={() => setRead(true)}>Marcar tudo como lido</Button>', 'actions'],
        '  </NotificationDrawerHeader>',
        '  <NotificationDrawerBody>',
        '    <NotificationDrawerList aria-label="Notificações recentes">',
        '      <NotificationDrawerListItem variant="danger" isRead={read} onClick={() => setRead(true)}>',
        '        <NotificationDrawerListItemHeader variant="danger" title="Implantação falhou" />',
        v.time ? ['        <NotificationDrawerListItemBody timestamp="há 5 minutos">pagamentos voltou à versão anterior.</NotificationDrawerListItemBody>', 'time'] : '        <NotificationDrawerListItemBody>pagamentos voltou à versão anterior.</NotificationDrawerListItemBody>',
        '      </NotificationDrawerListItem>',
        '    </NotificationDrawerList>',
        '  </NotificationDrawerBody>',
        '</NotificationDrawer>',
      ),
    }),
  props: propTable<NotificationDrawerProps>()([{ name: 'children', type: 'ReactNode', default: '—', description: 'Header (count, unreadText) e Body com as listas; itens têm variant, isRead e onClick.' }]),
}

export default doc
