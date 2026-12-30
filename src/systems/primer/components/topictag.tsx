import { TopicTag } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const topics = ['react', 'design-system', 'typescript', 'acessibilidade', 'open-source', 'ui']

const doc: ComponentDoc = {
  controls: [range('count', 'Quantidade', 4, [1, 6, 1], { prop: false })],
  Preview: ({ values }) => (
    <TopicTag.Group style={{ justifyContent: 'center', maxWidth: 320 }}>
      {topics.slice(0, Number(values.count)).map((topic) => (
        <TopicTag key={topic} href="#/primer/topictag">{topic}</TopicTag>
      ))}
    </TopicTag.Group>
  ),
  Usage: () => <Usage intro="Assunto de um repositório, sempre como link para a busca daquele tema." tips={['Experimental: importe de @primer/react/experimental.', 'Não use como rótulo de estado: para isso há Label.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['TopicTag'],
      body: jsx('TopicTag.Group', [], topics.slice(0, Number(v.count)).map((t) => line(`<TopicTag href="/topics/${t}">${t}</TopicTag>`, 'count'))),
    }),
  props: propTable<ComponentProps<typeof TopicTag>>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino do tema.' },
    { name: 'as', type: 'elemento', default: "'a'", description: 'Troque pelo Link do seu roteador.' },
  ]),
}
export default doc
