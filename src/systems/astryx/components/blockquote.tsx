import { Blockquote, type BlockquoteProps } from '@astryxdesign/core/Blockquote'
import { jsx, line, propTable, text } from '../../code'
import { txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [txt('children', 'Citação', 'O melhor formulário é o que faz poucas perguntas.'), txt('cite', 'Autoria', 'Guia interno de produto')],
  Preview: ({ values }) => (
    <div className="ax-wide">
      <Blockquote cite={String(values.cite) || undefined}>{String(values.children)}</Blockquote>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Blockquote destaca um <b>trecho citado</b>: fala de cliente, depoimento ou excerto de outra fonte.</>}
      sections={[
        {
          title: 'Citação ou aviso',
          good: { caption: 'Palavras de outra pessoa, com a fonte.', node: <Blockquote cite="Cliente, pesquisa de março">Terminei o cadastro sem pedir ajuda.</Blockquote> },
          bad: { caption: 'Aviso do sistema não é citação: use Banner.', node: <Blockquote>Atenção: o sistema ficará fora do ar às 22h.</Blockquote> },
        },
      ]}
      tips={['Passe a fonte em cite, não dentro do texto: ela vira um elemento <cite>.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Blockquote'],
      body: jsx('Blockquote', [!!v.cite && line(`cite="${String(v.cite).replaceAll('"', '&quot;')}"`, 'cite')], [text('children', v.children)]),
    }),
  props: propTable<BlockquoteProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto citado.' },
    { name: 'cite', type: 'ReactNode', default: '—', description: 'Autoria ou fonte.' },
  ]),
}

export default doc
