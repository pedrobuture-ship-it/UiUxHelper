import { ChatMessage, ChatMessageBubble, ChatMessageList, ChatSystemMessage, type ChatSystemMessageProps } from '@astryxdesign/core/Chat'
import { UserPlus } from 'lucide-react'
import { jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Variante', 'default', [['default', 'Aviso'], ['divider', 'Divisor']]),
    txt('children', 'Texto', 'Davi entrou na conversa'),
    bool('icon', 'Com ícone'),
  ],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <ChatMessageList>
        <ChatMessage sender="user">
          <ChatMessageBubble>Vou chamar o Davi.</ChatMessageBubble>
        </ChatMessage>
        <ChatSystemMessage variant={values.variant as ChatSystemMessageProps['variant']} icon={values.icon ? <UserPlus size={14} /> : undefined}>
          {String(values.children)}
        </ChatSystemMessage>
        <ChatMessage sender="assistant">
          <ChatMessageBubble>Bem-vindo, Davi.</ChatMessageBubble>
        </ChatMessage>
      </ChatMessageList>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>ChatSystemMessage é um <b>aviso da própria conversa</b>, sem autor: uma data, alguém que entrou, um assunto que mudou.</>}
      sections={[
        {
          title: 'Uma frase curta',
          good: { caption: 'Fato em poucas palavras.', node: <ChatSystemMessage variant="divider">Ontem</ChatSystemMessage> },
          bad: {
            caption: 'Fala de alguém ou texto longo pede balão.',
            node: <ChatSystemMessage>Ana disse que o relatório chega amanhã cedo, junto com as notas e a lista de pendências.</ChatSystemMessage>,
          },
        },
      ]}
      tips={['O ícone é enfeite: o texto precisa dizer tudo.', 'Divisor para datas e seções; aviso para o resto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ChatSystemMessage'],
      extraImports: [!!v.icon && lucide('UserPlus')],
      body: jsx('ChatSystemMessage', [str('variant', v.variant, 'default'), raw('icon', v.icon, 'icon={<UserPlus size={14} />}')], [text('children', v.children)]),
    }),
  props: propTable<ChatSystemMessageProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O texto.' },
    { name: 'variant', type: "'default' | 'divider'", default: "'default'", description: 'Centralizado ou com linhas dos lados.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone opcional.' },
  ]),
}

export default doc
