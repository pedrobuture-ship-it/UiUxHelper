import type { ComponentProps } from 'react'
import { BrNotification } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type NotificationProps = ComponentProps<typeof BrNotification>

const notices = [
  { content: 'Seu pedido 2026-0001 foi aprovado.', isBold: true },
  { content: 'Falta enviar um comprovante.' },
  { content: 'O atendimento de sexta foi remarcado.' },
  { content: 'Documento disponível para baixar.' },
]

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Notificações'),
    txt('subtitle', 'Subtítulo', 'Maria Exemplo'),
    range('count', 'Avisos', 3, [1, 4, 1], { prop: 'items' }),
    bool('closable', 'Pode fechar'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 340, textAlign: 'left' }}>
      <BrNotification
        key={JSON.stringify(values)}
        title={String(values.title) || undefined}
        subtitle={String(values.subtitle) || undefined}
        items={notices.slice(0, Number(values.count))}
        closable={values.closable as boolean}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Painel de avisos <b>para a pessoa</b>, em geral aberto por um botão no cabeçalho.
        </>
      }
      sections={[
        {
          title: 'Relevância',
          good: { caption: 'Algo que mudou e é dela.', node: <p>"Seu pedido foi aprovado."</p> },
          bad: { caption: 'Propaganda no mesmo lugar ensina a ignorar.', node: <p>"Conheça nossas redes sociais!"</p> },
        },
      ]}
      tips={['Destaque o que ainda não foi lido.', 'Aviso urgente também precisa de outro canal.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrNotification'],
      body: jsx('BrNotification', [
        !!v.title && str('title', v.title),
        !!v.subtitle && str('subtitle', v.subtitle),
        { key: 'count', text: `items={[${notices.slice(0, Number(v.count)).map((n) => `{ content: '${n.content}' }`).join(', ')}]}` },
        flag('closable', v.closable),
      ]),
    }),
  props: propTable<NotificationProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título do painel.' },
    { name: 'subtitle', type: 'ReactNode', default: '—', description: 'Subtítulo.' },
    { name: 'items', type: '{ content, icon?, isBold?, isDanger?, onClick? }[]', default: '—', description: 'Os avisos.' },
    { name: 'tabs', type: '{ title, icon, items }[]', default: '—', description: 'Avisos separados em abas.' },
    { name: 'closable', type: 'boolean', default: 'false', description: 'Botão de fechar.' },
    { name: 'hidden', type: 'boolean', default: 'false', description: 'Esconde o painel.' },
  ]),
}

export default doc
