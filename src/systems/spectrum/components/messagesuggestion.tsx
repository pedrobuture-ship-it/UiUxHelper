import { MessageSuggestion, MessageSuggestionList } from '@react-spectrum/ai'
import { useState, type ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof MessageSuggestionList>

const ideas = ['Resuma em três pontos', 'Compare com o mês anterior', 'Escreva um e-mail para o time', 'Quais são os riscos?']

function Demo({ v }: { v: Partial<Values> }) {
  const [chosen, setChosen] = useState('')
  const count = Number(v.count ?? 3)
  return (
    <div className="sp-narrow">
      <MessageSuggestionList key={count} title={String(v.title ?? 'Experimente perguntar')} size={(v.size ?? 'M') as Props['size']}>
        {ideas.slice(0, count).map((idea) => (
          <MessageSuggestion key={idea} onPress={() => setChosen(idea)}>
            {idea}
          </MessageSuggestion>
        ))}
      </MessageSuggestionList>
      <p role="status">{chosen && `Escolhida: ${chosen}`}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Experimente perguntar'),
    range('count', 'Quantidade', 3, [1, 4, 1], { prop: false }),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          MessageSuggestion é um <b>pedido pronto</b> que a pessoa toca para continuar a conversa, agrupado por um título em MessageSuggestionList.
        </>
      }
      sections={[
        {
          title: 'Sugestão que dá para enviar',
          good: { caption: 'Um pedido completo, na voz de quem pergunta.', node: <span>“Compare com o mês anterior”</span> },
          bad: { caption: 'Um tema solto deixa dúvida sobre o que acontece.', node: <span>“Comparações”</span> },
        },
      ]}
      tips={['Duas a quatro sugestões bastam.', 'Sugira só o que o assistente consegue fazer.']}
    />
  ),
  code: (v) =>
    example({
      ai: ['MessageSuggestion', 'MessageSuggestionList'],
      body: jsx(
        'MessageSuggestionList',
        [str('title', v.title), str('size', v.size, 'M')],
        ideas.slice(0, Number(v.count)).map((idea) => line(`<MessageSuggestion onPress={() => console.log('${idea}')}>${idea}</MessageSuggestion>`, 'count')),
      ),
    }),
  props: propTable<Props>()([
    { name: 'title', type: 'string', default: '—', description: 'Título acima das sugestões (obrigatório).' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho de todas.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os MessageSuggestion, cada um com onPress.' },
    { name: 'styles', type: 'StyleString', default: '—', description: 'Estilos da macro style().' },
  ]),
}

export default doc
