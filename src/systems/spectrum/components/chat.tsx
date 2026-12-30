import { Alert, Chat, ExecutionTrace, ExecutionTraceItem, MessageFeedback, MessageSuggestion, MessageSuggestionList, PromptField, PromptFieldSubmitButton, PromptFieldToolbar, PromptFieldValue, PromptTokenField, ResponseStatus, ResponseStatusPanel, ResponseStatusTitle, Thread, ThreadItem, UserMessage, type ThreadProps } from '@react-spectrum/ai'
import { pencil } from '@react-spectrum/ai/loader'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useEffect, useRef, useState } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'
import { disclaimer, disclaimerLine } from './ai-shared'

type Item = { id: number; from: 'user' | 'ai' | 'steps' | 'welcome' | 'busy' | 'notice'; text: string }

const start: Item[] = [
  { id: 1, from: 'user', text: 'Como foram as vendas de novembro?' },
  { id: 2, from: 'steps', text: 'Relatório lido' },
  { id: 3, from: 'ai', text: 'Novembro fechou 12% acima de outubro. A loja on-line puxou a alta.' },
]

const question = 'Resuma o mês em três pontos'
const answer = 'Exemplo de resposta: este site não está ligado a nenhum modelo de IA.'
const right = style({ marginStart: 'auto' })
const end = style({ display: 'flex', justifyContent: 'end' })
const reply = style({ font: 'body', margin: 0 })

function Demo({ v }: { v: Partial<Values> }) {
  const [messages, setMessages] = useState<Item[]>(v.welcome ? [] : start)
  const [value, setValue] = useState(() => new PromptFieldValue([]))
  const [waiting, setWaiting] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const send = (text: string) => {
    const id = Date.now()
    setMessages((list) => [...list, { id, from: 'user', text }])
    setValue(new PromptFieldValue([]))
    setWaiting(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setMessages((list) => [...list, { id: id + 1, from: 'ai', text: answer }])
      setWaiting(false)
    }, 1500)
  }
  const stop = () => {
    window.clearTimeout(timer.current)
    setWaiting(false)
  }

  const busy = waiting || !!v.isGenerating
  const base: Item[] = [
    ...(messages.length ? messages.filter((m) => m.from !== 'steps' || v.steps) : [{ id: 0, from: 'welcome' as const, text: 'Sugestões' }]),
    ...(v.notice ? [{ id: -2, from: 'notice' as const, text: 'Os dados são de ontem.' }] : []),
    ...(busy ? [{ id: -1, from: 'busy' as const, text: 'Lendo o relatório' }] : []),
  ]
  // A Thread guarda o que desenhou para cada objeto; um objeto novo faz a opção trocada aparecer.
  const items = base.map((m) => ({ ...m, feedback: !!v.feedback }))

  return (
    <div className="sp-chat">
      <Chat styles={style({ height: 'full' })}>
        <Thread items={items} aria-label="Conversa sobre vendas">
          {(m: (typeof items)[number]) => (
            <ThreadItem textValue={m.text}>
              {m.from === 'user' ? (
                <div className={end}>
                  <UserMessage>{m.text}</UserMessage>
                </div>
              ) : m.from === 'ai' ? (
                <div>
                  <p className={reply}>{m.text}</p>
                  {m.feedback && <MessageFeedback />}
                </div>
              ) : m.from === 'steps' ? (
                <ResponseStatus status="success">
                  <ResponseStatusTitle>{m.text}</ResponseStatusTitle>
                  <ResponseStatusPanel>
                    <ExecutionTrace>
                      <ExecutionTraceItem status="success">Abrir o relatório de vendas</ExecutionTraceItem>
                      <ExecutionTraceItem status="success">Comparar com outubro</ExecutionTraceItem>
                    </ExecutionTrace>
                  </ResponseStatusPanel>
                </ResponseStatus>
              ) : m.from === 'busy' ? (
                <ResponseStatus status="pending">
                  <ResponseStatusTitle pixelLoader={pencil}>{m.text}</ResponseStatusTitle>
                </ResponseStatus>
              ) : m.from === 'notice' ? (
                <Alert variant="notice">{m.text}</Alert>
              ) : (
                <MessageSuggestionList title="Experimente perguntar">
                  <MessageSuggestion onPress={() => send(question)}>{question}</MessageSuggestion>
                  <MessageSuggestion onPress={() => send('O que caiu em relação a outubro?')}>O que caiu em relação a outubro?</MessageSuggestion>
                </MessageSuggestionList>
              )}
            </ThreadItem>
          )}
        </Thread>
        <PromptField size="S" value={value} onChange={setValue} isGenerating={busy} onStop={stop} onSubmit={(prompt) => send(prompt.toString())} aiDisclaimer={disclaimer}>
          <PromptTokenField placeholder="Pergunte sobre as vendas" pixelLoader={pencil} />
          <PromptFieldToolbar>
            <div className={right}>
              <PromptFieldSubmitButton />
            </div>
          </PromptFieldToolbar>
        </PromptField>
      </Chat>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('welcome', 'Conversa vazia', false, { prop: false, hint: 'Começa só com sugestões; toque em uma.' }),
    bool('steps', 'Mostrar etapas', true, { prop: false }),
    bool('feedback', 'Avaliação nas respostas', true, { prop: false }),
    bool('notice', 'Aviso na conversa', false, { prop: false }),
    bool('isGenerating', 'Resposta chegando', false, { prop: 'isGenerating' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.welcome)} v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Chat junta a <b>lista de mensagens</b> (Thread) e o <b>campo de pedido</b> (PromptField) de uma conversa com um assistente. Ele cuida da rolagem até a
          mensagem nova. Escreva uma pergunta e envie para ver o ciclo.
        </>
      }
      sections={[
        {
          title: 'Conversa vazia',
          good: { caption: 'Comece com sugestões concretas do que dá para pedir.', node: <span>“Resuma o mês em três pontos”</span> },
          bad: { caption: 'Uma tela em branco não diz o que o assistente sabe fazer.', node: <span>“Pergunte qualquer coisa”</span> },
        },
        {
          title: 'Enquanto a resposta não vem',
          good: { caption: 'Diga o que está acontecendo.', node: <span>“Lendo o relatório”</span> },
          bad: { caption: 'Um aviso genérico não ajuda a decidir se vale esperar.', node: <span>“Aguarde…”</span> },
        },
      ]}
      tips={[
        'O pacote @react-spectrum/ai ainda está na versão 0.x: a API pode mudar entre versões.',
        'Dê um aria-label à Thread e um textValue a cada ThreadItem, para o leitor de tela.',
        'Ofereça como parar uma resposta longa (isGenerating e onStop no PromptField).',
      ]}
    />
  ),
  code: (v) =>
    example({
      ai: [
        ...(v.notice ? ['Alert'] : []),
        'Chat',
        ...(v.feedback ? ['MessageFeedback'] : []),
        ...(v.welcome ? ['MessageSuggestion', 'MessageSuggestionList'] : []),
        'PromptField',
        'PromptFieldSubmitButton',
        'PromptFieldToolbar',
        'PromptFieldValue',
        'PromptTokenField',
        ...(v.isGenerating || (v.steps && !v.welcome) ? ['ResponseStatus', 'ResponseStatusTitle'] : []),
        ...(v.steps && !v.welcome ? ['ExecutionTrace', 'ExecutionTraceItem', 'ResponseStatusPanel'] : []),
        'Thread',
        'ThreadItem',
        'UserMessage',
      ],
      extraImports: [v.isGenerating ? { key: 'isGenerating', text: "import { pencil } from '@react-spectrum/ai/loader'" } : false, useStateImport],
      setup: [
        line('let [value, setValue] = useState(() => new PromptFieldValue([]))'),
        line('let [messages, setMessages] = useState<{ id: number; from: string; text: string }[]>(['),
        ...(v.welcome
          ? []
          : [
              line("  { id: 1, from: 'user', text: 'Como foram as vendas de novembro?' },"),
              ...(v.steps ? [line("  { id: 2, from: 'steps', text: 'Relatório lido' },", 'steps')] : []),
              line("  { id: 3, from: 'ai', text: 'Novembro fechou 12% acima de outubro.' },"),
            ]),
        ...(v.notice ? [line("  { id: 4, from: 'notice', text: 'Os dados são de ontem.' },", 'notice')] : []),
        ...(v.isGenerating ? [line("  { id: 5, from: 'busy', text: 'Lendo o relatório' },", 'isGenerating')] : []),
        line('])', v.welcome ? 'welcome' : undefined),
        line(''),
        line("let send = (text: string) => setMessages([...messages, { id: Date.now(), from: 'user', text }])"),
      ],
      body: jsx(
        'Chat',
        [],
        [
          ...(v.welcome
            ? [
                line('<MessageSuggestionList title="Experimente perguntar">', 'welcome'),
                line(`  <MessageSuggestion onPress={() => send('${question}')}>`, 'welcome'),
                line(`    ${question}`, 'welcome'),
                line('  </MessageSuggestion>', 'welcome'),
                line('</MessageSuggestionList>', 'welcome'),
              ]
            : []),
          ...jsx(
            'Thread',
            [line('items={messages}'), line('aria-label="Conversa sobre vendas"')],
            [
              line('{(m) => ('),
              line('  <ThreadItem textValue={m.text}>'),
              line("    {m.from === 'user' && <UserMessage>{m.text}</UserMessage>}"),
              line("    {m.from === 'ai' && ("),
              line('      <div>'),
              line('        <p>{m.text}</p>'),
              ...(v.feedback ? [line('        <MessageFeedback />', 'feedback')] : []),
              line('      </div>'),
              line('    )}'),
              ...(v.steps && !v.welcome
                ? [
                    line("    {m.from === 'steps' && (", 'steps'),
                    line('      <ResponseStatus status="success">', 'steps'),
                    line('        <ResponseStatusTitle>{m.text}</ResponseStatusTitle>', 'steps'),
                    line('        <ResponseStatusPanel>', 'steps'),
                    line('          <ExecutionTrace>', 'steps'),
                    line('            <ExecutionTraceItem status="success">Comparar com outubro</ExecutionTraceItem>', 'steps'),
                    line('          </ExecutionTrace>', 'steps'),
                    line('        </ResponseStatusPanel>', 'steps'),
                    line('      </ResponseStatus>', 'steps'),
                    line('    )}', 'steps'),
                  ]
                : []),
              ...(v.notice ? [line("    {m.from === 'notice' && <Alert variant=\"notice\">{m.text}</Alert>}", 'notice')] : []),
              ...(v.isGenerating
                ? [
                    line("    {m.from === 'busy' && (", 'isGenerating'),
                    line('      <ResponseStatus status="pending">', 'isGenerating'),
                    line('        <ResponseStatusTitle pixelLoader={pencil}>{m.text}</ResponseStatusTitle>', 'isGenerating'),
                    line('      </ResponseStatus>', 'isGenerating'),
                    line('    )}', 'isGenerating'),
                  ]
                : []),
              line('  </ThreadItem>'),
              line(')}'),
            ],
          ),
          ...jsx(
            'PromptField',
            [
              line('size="S"'),
              line('value={value}'),
              line('onChange={setValue}'),
              v.isGenerating ? { key: 'isGenerating', text: 'isGenerating' } : false,
              line('onSubmit={(prompt) => send(prompt.toString())}'),
              line(disclaimerLine),
            ],
            [
              line('<PromptTokenField placeholder="Pergunte sobre as vendas" />'),
              line('<PromptFieldToolbar>'),
              line('  <PromptFieldSubmitButton />'),
              line('</PromptFieldToolbar>'),
            ],
          ),
        ],
      ),
    }),
  props: propTable<ThreadProps<Item>>()([
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Mensagens da Thread.' },
    { name: 'children', type: '(item: T) => ReactNode', default: '—', description: 'Cada mensagem, dentro de um ThreadItem.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da conversa para leitores de tela.' },
    { name: 'scrollEndThreshold', type: 'number', default: '100', description: 'Distância do fim, em px, em que a lista ainda acompanha o que chega.' },
    { name: 'styles', type: 'StyleString', default: '—', description: 'Estilos da macro style().' },
  ]),
}

export default doc
