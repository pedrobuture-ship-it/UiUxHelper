import { useState } from 'react'
import { CommentPin, type CommentPinProps, type CommentUser } from '@astryxdesign/core/CommentPin'
import { flag, jsx, num, propTable, raw, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const users: CommentUser[] = [
  { id: 'ana', name: 'Ana Prado' },
  { id: 'bruno', name: 'Bruno Lima' },
  { id: 'carla', name: 'Carla Souza' },
]

// O componente ignora um total de não lidas maior que o de conversas.
const unread = (v: Values) => Math.min(Number(v.unreadCount), Number(v.threadCount))

const label = (v: Values) => {
  const n = Number(v.people)
  return n === 1 ? 'Abrir comentário de Ana Prado' : `Abrir comentários de Ana Prado e mais ${n - 1}`
}

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const [first, ...rest] = users.slice(0, Number(values.people))
  return (
    <div style={{ position: 'relative', width: 240 }}>
      <img src={picture('#7db7e8', '#2f7d5c')} alt="Desenho de morro e sol" style={{ display: 'block', width: '100%', borderRadius: 'var(--radius-container)' }} />
      <CommentPin
        label={label(values)}
        participants={[first, ...rest]}
        size={values.size as CommentPinProps['size']}
        threadCount={Number(values.threadCount)}
        unreadCount={unread(values)}
        isDisabled={Boolean(values.isDisabled)}
        isHighlighted={open}
        onClick={() => setOpen(!open)}
        style={{ position: 'absolute', insetInlineStart: 80, insetBlockStart: 110 }}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'sm', [['sm', 'P'], ['md', 'M'], ['lg', 'G']]),
    choice('people', 'Participantes', '1', [['1', '1'], ['2', '2'], ['3', '3']]),
    range('threadCount', 'Conversas no ponto', 1, [1, 12, 1]),
    range('unreadCount', 'Não lidas', 0, [0, 5, 1], { hint: 'Nunca passa do total de conversas.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>CommentPin marca <b>onde há comentários</b> numa imagem, documento, quadro ou tabela. Clicar nele abre a conversa, que é montada por quem usa o componente.</>}
      sections={[
        {
          title: 'Identidade pelas pessoas',
          good: { caption: 'Avatar de quem comentou e a quantidade.', node: <CommentPin label="Abrir 4 comentários de Ana Prado e Bruno Lima" participants={[users[0], users[1]]} threadCount={4} /> },
          bad: { caption: 'Rótulo vago não diz o que abre.', node: <CommentPin label="Pino" participants={[users[0]]} /> },
        },
      ]}
      tips={[
        'Passe quem lidera a conversa primeiro.',
        'Posição, zoom, agrupamento e conversa aberta são responsabilidade da aplicação.',
        'Comentário resolvido: não renderize o pino; se ele tinha o foco, mova o foco antes.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['CommentPin'],
      body: jsx('CommentPin', [
        str('label', label(v)),
        raw(
          'people',
          true,
          `participants={[${users
            .slice(0, Number(v.people))
            .map((u) => `{ id: '${u.id}', name: '${u.name}' }`)
            .join(', ')}]}`,
        ),
        str('size', v.size, 'sm'),
        num('threadCount', v.threadCount, 1),
        num('unreadCount', unread(v), 0),
        flag('isDisabled', v.isDisabled),
        raw('click', true, "onClick={() => console.log('abrir conversa')}"),
      ]),
    }),
  props: propTable<CommentPinProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome da ação, lido e mostrado em dica.' },
    { name: 'participants', type: '[CommentUser, ...CommentUser[]]', default: '—', description: 'Quem participa; a primeira pessoa aparece.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'sm'", description: 'Altura do pino.' },
    { name: 'threadCount', type: 'number', default: '1', description: 'Conversas agrupadas no ponto.' },
    { name: 'unreadCount', type: 'number', default: '0', description: 'Não lidas; acende o ponto de destaque.' },
    { name: 'isHighlighted', type: 'boolean', default: 'false', description: 'Contorna o pino aberto.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Bloqueia a ação.' },
    { name: 'onClick', type: 'MouseEventHandler', default: '—', description: 'Abre ou fecha a conversa.' },
  ]),
}

export default doc
