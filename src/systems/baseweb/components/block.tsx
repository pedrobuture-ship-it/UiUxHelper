import { Block, type BlockProps } from 'baseui/block'
import { jsx, line, propTable, str } from '../../code'
import { choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    select('padding', 'Espaço interno', 'scale800', ['scale300', 'scale600', 'scale800', 'scale1200'], { hint: 'Nomes da escala do tema.' }),
    select('backgroundColor', 'Fundo', 'backgroundSecondary', ['backgroundSecondary', 'backgroundInversePrimary', 'backgroundAccent', 'backgroundPositive']),
    choice('flexDirection', 'Direção', 'row', [['row', 'Linha'], ['column', 'Coluna']]),
    select('gridGap', 'Vão', 'scale400', ['scale200', 'scale400', 'scale800']),
  ],
  Preview: ({ values }) => (
    <Block
      display="flex"
      flexDirection={values.flexDirection as 'row'}
      padding={String(values.padding)}
      gridGap={String(values.gridGap)}
      backgroundColor={String(values.backgroundColor)}
      color={values.backgroundColor === 'backgroundInversePrimary' ? 'contentInversePrimary' : values.backgroundColor === 'backgroundSecondary' ? 'contentPrimary' : 'contentOnColor'}
    >
      {['A', 'B', 'C'].map((x) => (
        <Block key={x} padding="scale400" overrides={{ Block: { style: { border: '1px dashed currentColor' } } }}>
          Item {x}
        </Block>
      ))}
    </Block>
  ),
  Usage: () => <Usage intro="Block é uma div que recebe o estilo por props, usando nomes do tema em vez de valores soltos." tips={['Quase toda prop aceita uma lista, com um valor por largura de tela: ["scale300", "scale800"].', 'Para estilo mais elaborado, a biblioteca recomenda useStyletron.']} />,
  code: (v) =>
    example({
      from: 'block',
      imports: ['Block'],
      body: jsx('Block', [{ text: 'display="flex"' }, str('flexDirection', v.flexDirection, 'row'), str('padding', v.padding), str('gridGap', v.gridGap), str('backgroundColor', v.backgroundColor)], [line('Item A')]),
    }),
  props: propTable<BlockProps>()([
    { name: 'as', type: 'elemento', default: "'div'", description: 'Elemento HTML.' },
    { name: 'display', type: 'CSS por tela', default: '—', description: 'flex, grid, none…' },
    { name: 'padding', type: 'escala ou CSS', default: '—', description: 'Espaço interno. Há também margin e os lados.' },
    { name: 'gridGap', type: 'escala ou CSS', default: '—', description: 'Vão entre filhos.' },
    { name: 'backgroundColor', type: 'cor do tema', default: '—', description: 'Fundo.' },
    { name: 'color', type: 'cor do tema', default: '—', description: 'Texto.' },
    { name: 'font', type: 'fonte do tema', default: '—', description: 'Estilo de texto, como ParagraphMedium.' },
  ]),
}
export default doc
