import { Avatar } from '@astryxdesign/core/Avatar'
import { ChatMessage, ChatMessageBubble, ChatMessageList, ChatMessageMetadata, type ChatMessageBubbleProps, type ChatMessageMetadataProps } from '@astryxdesign/core/Chat'
import { jsx, line, propTable, raw, str, text } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const sender = (v: Values) => v.sender as 'user' | 'assistant'
const status = (v: Values) => (v.status || undefined) as ChatMessageMetadataProps['status']

const doc: ComponentDoc = {
  controls: [
    choice('sender', 'Quem fala', 'user', [['user', 'Pessoa'], ['assistant', 'Assistente']]),
    choice('variant', 'Balão', 'filled', [['filled', 'Preenchido'], ['ghost', 'Sem fundo']]),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Equilibrada'], ['spacious', 'Folgada']]),
    txt('text', 'Mensagem', 'Pode me mandar o resumo da semana?'),
    bool('avatar', 'Com avatar', true),
    bool('name', 'Com nome'),
    bool('group', 'Duas mensagens seguidas'),
    select('status', 'Entrega', 'read', [['', 'Nenhuma'], ['sending', 'Enviando'], ['sent', 'Enviada'], ['delivered', 'Entregue'], ['read', 'Lida'], ['error', 'Falhou']]),
  ],
  Preview: ({ values }) => {
    const who = sender(values) === 'user' ? 'Ana Prado' : 'Assistente'
    const variant = values.variant as ChatMessageBubbleProps['variant']
    const metadata = <ChatMessageMetadata timestamp="14:32" status={status(values)} />
    return (
      <div className="ax-wide">
        <ChatMessageList density={values.density as 'balanced'}>
          <ChatMessage sender={sender(values)} avatar={values.avatar ? <Avatar name={who} size="sm" /> : undefined}>
            <ChatMessageBubble variant={variant} name={values.name ? who : undefined} group={values.group ? 'first' : undefined} metadata={values.group ? undefined : metadata}>
              {String(values.text)}
            </ChatMessageBubble>
            {Boolean(values.group) && (
              <ChatMessageBubble variant={variant} group="last" metadata={metadata}>
                Obrigada!
              </ChatMessageBubble>
            )}
          </ChatMessage>
        </ChatMessageList>
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>ChatMessage diz <b>quem falou</b> e alinha o conteúdo; ChatMessageBubble é o balão; ChatMessageMetadata é a linha de hora, rodapé e entrega.</>}
      sections={[
        {
          title: 'Metadados num lugar só',
          good: {
            caption: 'No último balão, alinhado ao texto.',
            node: (
              <ChatMessage sender="assistant">
                <ChatMessageBubble metadata={<ChatMessageMetadata timestamp="14:32" />}>Relatório pronto.</ChatMessageBubble>
              </ChatMessage>
            ),
          },
          bad: {
            caption: 'No balão e na mensagem, a hora se repete.',
            node: (
              <ChatMessage sender="assistant" metadata={<ChatMessageMetadata timestamp="14:32" />}>
                <ChatMessageBubble metadata={<ChatMessageMetadata timestamp="14:32" />}>Relatório pronto.</ChatMessageBubble>
              </ChatMessage>
            ),
          },
        },
      ]}
      tips={['Não misture balão preenchido e sem fundo do mesmo lado.', 'Resposta longa, com código ou tabela, fica melhor sem fundo (ghost).', 'Nome no primeiro balão do grupo, hora no último.']}
    />
  ),
  code: (v) => {
    const who = sender(v) === 'user' ? 'Ana Prado' : 'Assistente'
    const variant = v.variant === 'ghost' ? ' variant="ghost"' : ''
    const name = v.name ? ` name="${who}"` : ''
    const metadata = ` metadata={<ChatMessageMetadata timestamp="14:32"${v.status ? ` status="${v.status}"` : ''} />}`
    return example({
      imports: [...(v.avatar ? ['Avatar'] : []), 'ChatMessage', 'ChatMessageBubble', 'ChatMessageMetadata'],
      body: jsx(
        'ChatMessage',
        [str('sender', v.sender), str('density', v.density, 'balanced'), raw('avatar', v.avatar, `avatar={<Avatar name="${who}" size="sm" />}`)],
        v.group
          ? [line(`<ChatMessageBubble${variant}${name} group="first">${text('text', v.text).text}</ChatMessageBubble>`), line(`<ChatMessageBubble${variant} group="last"${metadata}>Obrigada!</ChatMessageBubble>`)]
          : [line(`<ChatMessageBubble${variant}${name}${metadata}>${text('text', v.text).text}</ChatMessageBubble>`)],
      ),
    })
  },
  props: propTable<ChatMessageBubbleProps & ChatMessageMetadataProps & { sender: string; avatar: unknown; density: string }>()([
    { name: 'sender', type: "'user' | 'assistant' | 'system'", default: '—', description: 'ChatMessage: quem enviou; define o alinhamento.' },
    { name: 'avatar', type: 'ReactNode', default: '—', description: 'ChatMessage: avatar ao lado.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: 'a da lista', description: 'ChatMessage: espaçamento.' },
    { name: 'variant', type: "'filled' | 'ghost'", default: "'filled'", description: 'Balão: com ou sem fundo.' },
    { name: 'name', type: 'ReactNode', default: '—', description: 'Balão: nome acima.' },
    { name: 'group', type: "'first' | 'middle' | 'last'", default: '—', description: 'Balão: posição num grupo; ajusta os cantos.' },
    { name: 'metadata', type: 'ReactNode', default: '—', description: 'Balão: linha abaixo.' },
    { name: 'timestamp', type: 'ReactNode', default: '—', description: 'Metadados: a hora.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Metadados: modelo usado, botão de copiar etc.' },
    { name: 'status', type: "'sending' | 'sent' | 'delivered' | 'read' | 'error'", default: '—', description: 'Metadados: entrega, com ícone e texto.' },
  ]),
}

export default doc
