import { Link, Text } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, propTable, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'guia de contribuição', { prop: 'children' }),
    bool('inline', 'Dentro de um texto', true, { prop: 'inline', hint: 'Sublinha o link no meio do parágrafo.' }),
    bool('muted', 'Discreto', false),
  ],
  Preview: ({ values }) => (
    <Text as="p">
      Antes de começar, leia o{' '}
      <Link href="#/primer/link" inline={values.inline as boolean} muted={values.muted as boolean}>
        {String(values.label)}
      </Link>
      .
    </Text>
  ),
  Usage: () => (
    <Usage
      intro="Leva a outra página ou a outro ponto da mesma."
      sections={[
        {
          title: 'Texto do link',
          good: { caption: 'Diz para onde vai.', node: <Link href="#/primer/link" inline>Ver o guia de contribuição</Link> },
          bad: { caption: '"Clique aqui" não diz nada fora do contexto.', node: <Link href="#/primer/link" inline>Clique aqui</Link> },
        },
      ]}
      tips={['No meio de um texto, use inline: cor sozinha não basta para reconhecer um link.', 'Para uma ação, use Button.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link'],
      body: jsx('Link', [{ text: 'href="/contribuir"' }, flag('inline', v.inline), flag('muted', v.muted)], [text('label', v.label)]),
    }),
  props: propTable<ComponentProps<typeof Link>>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Sublinhado, para texto corrido.' },
    { name: 'muted', type: 'boolean', default: 'false', description: 'Cor neutra.' },
    { name: 'as', type: 'elemento', default: "'a'", description: 'Troque pelo Link do seu roteador.' },
  ]),
}
export default doc
