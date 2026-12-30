import { Heading, HeadingLevel, type HeadingProps } from 'baseui/heading'
import { line, propTable } from '../../code'
import { select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título da página', 'Suas viagens', { prop: 'children' }),
    select('styleLevel', 'Aparência', '3', ['1', '2', '3', '4', '5', '6'], { hint: 'Muda só o tamanho; o nível vem do aninhamento.' }),
  ],
  Preview: ({ values }) => (
    <div style={{ textAlign: 'center' }}>
      <HeadingLevel>
        <Heading styleLevel={Number(values.styleLevel) as HeadingProps['styleLevel']}>{String(values.title)}</Heading>
        <HeadingLevel>
          <Heading styleLevel={6}>Este é um nível abaixo</Heading>
        </HeadingLevel>
      </HeadingLevel>
    </div>
  ),
  Usage: () => <Usage intro="Heading escolhe h1, h2, h3… pela profundidade de HeadingLevel, para a estrutura da página continuar correta." tips={['Separe nível (semântica) de styleLevel (tamanho).']} />,
  code: (v) =>
    example({
      from: 'heading',
      imports: ['Heading', 'HeadingLevel'],
      body: [
        line('<HeadingLevel>'),
        { key: 'styleLevel', text: `  <Heading styleLevel={${v.styleLevel}}>{${JSON.stringify(v.title)}}</Heading>` },
        line('  <HeadingLevel>'),
        line('    <Heading styleLevel={6}>Este é um nível abaixo</Heading>'),
        line('  </HeadingLevel>'),
        line('</HeadingLevel>'),
      ],
    }),
  props: propTable<HeadingProps>()([{ name: 'styleLevel', type: '1 a 6', default: 'o nível', description: 'Tamanho visual.' }]),
}
export default doc
