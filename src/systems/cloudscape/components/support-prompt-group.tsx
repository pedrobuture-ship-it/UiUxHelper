import SupportPromptGroup, { type SupportPromptGroupProps } from '@cloudscape-design/chat-components/support-prompt-group'
import Box from '@cloudscape-design/components/box'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const prompts = [
  ['resumo', 'Resumir as filas'],
  ['erros', 'Por que há erros?'],
  ['custo', 'Como gastar menos?'],
  ['alarme', 'Criar um alarme'],
  ['escala', 'Aumentar os consumidores'],
]

function Demo({ values }: { values: Values }) {
  const [chosen, setChosen] = useState('')
  return (
    <div className="cs-wide">
      <SupportPromptGroup
        ariaLabel="Sugestões de pergunta"
        alignment={values.alignment as SupportPromptGroupProps['alignment']}
        items={prompts.slice(0, Number(values.items) || 3).map(([id, text]) => ({ id, text, iconName: values.icons ? 'suggestions' : undefined }))}
        onItemClick={({ detail }) => setChosen(prompts.find(([id]) => id === detail.id)?.[1] ?? '')}
      />
      {chosen ? <Box color="text-body-secondary">Escolhida: {chosen}</Box> : null}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('alignment', 'Alinhamento', 'horizontal', [
      ['horizontal', 'Lado a lado', 'No começo da conversa.'],
      ['vertical', 'Empilhadas', 'Depois de uma resposta.'],
    ]),
    range('items', 'Sugestões', 3, [1, 5, 1], { prop: 'items' }),
    bool('icons', 'Ícones', false, { prop: 'items' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          <b>Perguntas prontas</b> que a pessoa escolhe numa conversa com IA, para começar ou continuar.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucas e específicas.', node: <Demo values={{ alignment: 'horizontal', items: 3 }} /> },
          bad: { caption: 'Muitas sugestões viram um menu.', node: <Demo values={{ alignment: 'vertical', items: 5 }} /> },
        },
      ]}
      tips={['Depois que uma mensagem for enviada, esconda as sugestões anteriores.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SupportPromptGroup'],
      body: [
        '<SupportPromptGroup',
        '  ariaLabel="Sugestões de pergunta"',
        on('alignment', v.alignment !== 'vertical', `  alignment="${v.alignment}"`),
        '  items={[',
        ...prompts.slice(0, Number(v.items)).map(([id, text]) => ({ key: v.icons ? 'icons' : 'items', text: `    { id: '${id}', text: '${text}'${v.icons ? ", iconName: 'suggestions'" : ''} },` })),
        '  ]}',
        '  onItemClick={({ detail }) => console.log(detail.id)}',
        '/>',
      ],
    }),
  props: propTable<SupportPromptGroupProps>()([
    { name: 'items', type: 'ReadonlyArray<{ id; text; iconName; iconPosition }>', default: '—', description: 'As sugestões.' },
    { name: 'onItemClick', type: '({ detail: { id } }) => void', default: '—', description: 'Escolha.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do grupo.' },
    { name: 'alignment', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Disposição.' },
  ]),
}

export default doc
