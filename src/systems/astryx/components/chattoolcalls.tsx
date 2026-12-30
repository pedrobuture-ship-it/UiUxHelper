import { ChatToolCalls, type ChatToolCallItem, type ChatToolCallsProps } from '@astryxdesign/core/Chat'
import { flag, jsx, propTable, raw, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const calls = (v: Values): ChatToolCallItem[] => {
  const status = v.status as ChatToolCallItem['status']
  const done = status === 'complete'
  const last: ChatToolCallItem = {
    key: '3',
    name: 'Testar',
    target: 'npm test',
    status,
    duration: done ? '4,2 s' : undefined,
    errorMessage: status === 'error' ? 'Um teste falhou.' : undefined,
  }
  if (v.count === '1') return [last]
  return [
    { key: '1', name: 'Ler', target: 'src/pedidos.ts', duration: '120 ms' },
    { key: '2', name: 'Editar', target: 'src/pedidos.ts', duration: '340 ms', additions: 12, deletions: 3 },
    last,
  ]
}

const literal = (c: ChatToolCallItem) =>
  `{ ${Object.entries(c)
    .filter(([, value]) => value !== undefined)
    .map(([k, value]) => `${k}: ${typeof value === 'string' ? `'${value}'` : String(value)}`)
    .join(', ')} }`

const doc: ComponentDoc = {
  controls: [
    choice('count', 'Chamadas', '3', [['1', 'Uma'], ['3', 'Três']]),
    choice('status', 'Estado da última', 'running', [['pending', 'Na fila'], ['running', 'Rodando'], ['complete', 'Concluída'], ['error', 'Erro']]),
    bool('defaultIsExpanded', 'Começa aberto', true),
    txt('label', 'Resumo do grupo', ''),
  ],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <ChatToolCalls key={String(values.defaultIsExpanded)} calls={calls(values)} label={String(values.label) || undefined} defaultIsExpanded={Boolean(values.defaultIsExpanded)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>ChatToolCalls mostra <b>o que o assistente fez</b> para responder: uma chamada aparece numa linha; várias viram um grupo que abre.</>}
      sections={[
        {
          title: 'Diga sobre o quê',
          good: { caption: 'Nome, alvo e duração.', node: <ChatToolCalls calls={[{ name: 'Ler', target: 'precos.csv', duration: '90 ms' }]} /> },
          bad: { caption: 'Só o nome não informa nada.', node: <ChatToolCalls calls={[{ name: 'Ferramenta' }]} /> },
        },
      ]}
      tips={['Informe sempre o estado: sem ele a chamada é tratada como concluída.', 'Saída longa (diff, terminal) vai em resultDetail, num bloco de código.', 'Use dentro da mensagem do assistente, não solto na tela.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ChatToolCalls'],
      body: jsx('ChatToolCalls', [
        str('label', v.label, ''),
        flag('defaultIsExpanded', !!v.defaultIsExpanded && v.count === '3'),
        raw('count', true, `calls={[${calls(v).map(literal).join(', ')}]}`),
      ]),
    }),
  props: propTable<ChatToolCallsProps>()([
    { name: 'calls', type: 'ChatToolCallItem[]', default: '—', description: 'name, status, target, duration, node, additions, deletions, errorMessage, resultDetail…' },
    { name: 'label', type: 'string', default: 'contagem', description: 'Resumo do grupo.' },
    { name: 'defaultIsExpanded', type: 'boolean', default: 'false', description: 'Começa aberto.' },
    { name: 'isExpanded', type: 'boolean', default: '—', description: 'Abertura controlada.' },
    { name: 'onExpandedChange', type: '(isExpanded: boolean) => void', default: '—', description: 'Ao abrir ou fechar.' },
  ]),
}

export default doc
