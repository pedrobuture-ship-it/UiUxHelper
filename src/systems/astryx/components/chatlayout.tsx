import { useState } from 'react'
import { ChatComposer, ChatLayout, ChatMessage, ChatMessageBubble, ChatMessageList, ChatSystemMessage, type ChatLayoutProps } from '@astryxdesign/core/Chat'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const start = [
  { id: 1, from: 'user' as const, text: 'Quantos pedidos ficaram pendentes ontem?' },
  { id: 2, from: 'assistant' as const, text: 'Ficaram 3 pedidos pendentes. Todos aguardam a confirmação do pagamento.' },
]

function Demo({ values }: { values: Values }) {
  const [messages, setMessages] = useState(start)
  const density = values.density as ChatLayoutProps['density']
  return (
    <div className="ax-box" style={{ height: 270, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <ChatLayout
        density={density}
        composer={
          <ChatComposer
            density={density}
            placeholder="Escreva uma pergunta"
            onSubmit={(text) => setMessages((m) => [...m, { id: m.length + 1, from: 'user', text }])}
          />
        }
        emptyState={<EmptyState title="Nenhuma mensagem" description="Faça a primeira pergunta." />}
      >
        {values.empty ? null : (
          <ChatMessageList>
            <ChatSystemMessage variant="divider">Hoje</ChatSystemMessage>
            {messages.map((m) => (
              <ChatMessage key={m.id} sender={m.from}>
                <ChatMessageBubble variant={m.from === 'assistant' && values.ghost ? 'ghost' : 'filled'}>{m.text}</ChatMessageBubble>
              </ChatMessage>
            ))}
          </ChatMessageList>
        )}
      </ChatLayout>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Equilibrada'], ['spacious', 'Folgada']]),
    bool('ghost', 'Resposta sem balão', true),
    bool('empty', 'Conversa vazia'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ChatLayout é a <b>casca de uma conversa</b>: as mensagens rolam e a caixa de escrever fica presa embaixo, com rolagem automática e botão para voltar ao fim.</>}
      tips={[
        'Dentro dele vão ChatMessageList e, na propriedade composer, ChatComposer.',
        'Ele ocupa a altura do contêiner: dê a altura ao pai, não ao leiaute.',
        'Um só por área de rolagem.',
        'Ofereça um estado vazio com uma sugestão do que perguntar.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ChatLayout', 'ChatMessageList', 'ChatMessage', 'ChatMessageBubble', 'ChatComposer', 'EmptyState'],
      extraImports: [useStateImport],
      setup: ["const [messages, setMessages] = useState<{ id: number; from: 'user' | 'assistant'; text: string }[]>([])"],
      body: [
        line("<div style={{ height: '100dvh', display: 'flex', flexDirection: 'column' }}>"),
        ...jsx(
          'ChatLayout',
          [
            str('density', v.density, 'balanced'),
            raw('composer', true, "composer={<ChatComposer placeholder=\"Escreva uma pergunta\" onSubmit={(text) => setMessages((m) => [...m, { id: m.length, from: 'user', text }])} />}"),
            raw('empty', true, 'emptyState={<EmptyState title="Nenhuma mensagem" description="Faça a primeira pergunta." />}'),
          ],
          [
            line('{messages.length > 0 && ('),
            line('  <ChatMessageList>'),
            line('    {messages.map((m) => ('),
            line('      <ChatMessage key={m.id} sender={m.from}>'),
            line(`        <ChatMessageBubble${v.ghost ? " variant={m.from === 'assistant' ? 'ghost' : 'filled'}" : ''}>{m.text}</ChatMessageBubble>`),
            line('      </ChatMessage>'),
            line('    ))}'),
            line('  </ChatMessageList>'),
            line(')}'),
          ],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</div>'),
      ],
    }),
  props: propTable<ChatLayoutProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'As mensagens, em geral um ChatMessageList.' },
    { name: 'composer', type: 'ReactNode', default: '—', description: 'A caixa de escrever, presa embaixo.' },
    { name: 'emptyState', type: 'ReactNode', default: '—', description: 'Aparece quando não há filhos.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Espaçamento geral.' },
    { name: 'scrollButton', type: 'ReactNode | null', default: 'botão padrão', description: 'Botão para voltar ao fim; null esconde.' },
    { name: 'scrollRef', type: 'RefObject<HTMLElement | null>', default: '—', description: 'Quando quem rola é um elemento de fora.' },
  ]),
}

export default doc
