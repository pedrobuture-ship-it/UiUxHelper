import Avatar from '@cloudscape-design/chat-components/avatar'
import ChatBubble, { type ChatBubbleProps } from '@cloudscape-design/chat-components/chat-bubble'
import ButtonGroup from '@cloudscape-design/components/button-group'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  const outgoing = values.type === 'outgoing'
  return (
    <div className="cs-wide">
      <ChatBubble
        ariaLabel={outgoing ? 'Ana Souza, 14h02' : 'Assistente, 14h02'}
        type={values.type as ChatBubbleProps['type']}
        avatar={outgoing ? <Avatar ariaLabel="Ana Souza" initials="AS" tooltipText="Ana Souza" /> : <Avatar color="gen-ai" iconName="gen-ai" ariaLabel="Assistente" tooltipText="Assistente" />}
        hideAvatar={values.hideAvatar as boolean}
        showLoadingBar={values.loading as boolean}
        stretch={values.stretch as boolean}
        actions={
          values.actions && !outgoing ? (
            <ButtonGroup
              variant="icon"
              ariaLabel="Ações da mensagem"
              items={[
                { type: 'icon-button', id: 'copiar', iconName: 'copy', text: 'Copiar' },
                { type: 'icon-button', id: 'bom', iconName: 'thumbs-up', text: 'Boa resposta' },
              ]}
            />
          ) : undefined
        }
      >
        {String(values.text)}
      </ChatBubble>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Autor', 'incoming', [
      ['incoming', 'Recebida', 'Do assistente ou de outra pessoa.'],
      ['outgoing', 'Enviada', 'De quem está usando.'],
    ]),
    txt('text', 'Mensagem', 'A fila pedidos tem 42 mensagens aguardando.', { prop: 'children' }),
    bool('actions', 'Ações', true, { prop: 'actions', hint: 'Nas mensagens recebidas.' }),
    bool('loading', 'Respondendo', false, { prop: 'showLoadingBar' }),
    bool('hideAvatar', 'Sem avatar visível'),
    bool('stretch', 'Largura total'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma <b>mensagem de conversa</b>, com avatar, conteúdo e ações.
        </>
      }
      sections={[
        {
          title: 'Autoria',
          good: { caption: 'O avatar diferencia quem fala.', node: <Demo values={{ type: 'incoming', text: 'Há 42 mensagens na fila.' }} /> },
          bad: { caption: 'Sem avatar em mensagens alternadas, fica difícil saber quem disse.', node: <Demo values={{ type: 'incoming', text: 'Há 42 mensagens na fila.', hideAvatar: true }} /> },
        },
      ]}
      tips={['Ações na mensagem ficam num Button group.', 'Diga sempre quando o conteúdo vem de IA.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ChatBubble', 'Avatar', ...(v.actions && v.type === 'incoming' ? ['ButtonGroup'] : [])],
      body: [
        '<ChatBubble',
        '  ariaLabel="Mensagem das 14h02"',
        { key: 'type', text: `  type="${v.type}"` },
        v.type === 'outgoing' ? { key: 'type', text: '  avatar={<Avatar ariaLabel="Ana Souza" initials="AS" />}' } : { key: 'type', text: '  avatar={<Avatar color="gen-ai" iconName="gen-ai" ariaLabel="Assistente" />}' },
        on('hideAvatar', v.hideAvatar, '  hideAvatar'),
        on('loading', v.loading, '  showLoadingBar'),
        on('stretch', v.stretch, '  stretch'),
        on('actions', v.actions && v.type === 'incoming', "  actions={<ButtonGroup variant=\"icon\" items={[{ type: 'icon-button', id: 'copiar', iconName: 'copy', text: 'Copiar' }]} />}"),
        '>',
        `  {${JSON.stringify(v.text)}}`,
        '</ChatBubble>',
      ],
    }),
  props: propTable<ChatBubbleProps>()([
    { name: 'type', type: "'incoming' | 'outgoing'", default: '—', description: 'Recebida ou enviada.' },
    { name: 'avatar', type: 'ReactNode', default: '—', description: 'Avatar do autor.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'A mensagem.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Autor e horário, para leitor de tela.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Ações sobre a mensagem.' },
    { name: 'showLoadingBar', type: 'boolean', default: '—', description: 'Ainda respondendo.' },
    { name: 'hideAvatar', type: 'boolean', default: '—', description: 'Esconde o avatar mantendo o espaço.' },
    { name: 'stretch', type: 'boolean', default: '—', description: 'Ocupa toda a largura.' },
    { name: 'align', type: "'start' | 'end'", default: "'start'", description: 'Alinhamento.' },
  ]),
}

export default doc
