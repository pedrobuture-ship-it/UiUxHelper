import { AspectRatio, Tile, type AspectRatioProps } from '@carbon/react'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const ratios = ['16x9', '9x16', '2x1', '1x2', '4x3', '3x4', '3x2', '2x3', '1x1']

const doc: ComponentDoc = {
  controls: [choice('ratio', 'Proporção', '16x9', ratios)],
  Preview: ({ values }) => (
    <div style={{ width: ['9x16', '1x2', '3x4', '2x3'].includes(String(values.ratio)) ? 140 : 280 }}>
      <AspectRatio ratio={values.ratio as AspectRatioProps['ratio']}>
        <Tile style={{ height: '100%' }}>{String(values.ratio)}</Tile>
      </AspectRatio>
    </div>
  ),
  Usage: () => <Usage intro="Mantém a proporção de um bloco em qualquer largura: capas, vídeos, miniaturas." tips={['O conteúdo precisa caber; texto demais estoura a caixa.', 'É a mesma série de proporções do 2x Grid.']} />,
  code: (v) => example({ imports: ['AspectRatio', 'Tile'], body: jsx('AspectRatio', [str('ratio', v.ratio)], [line('<Tile>Conteúdo</Tile>')]) }),
  props: propTable<AspectRatioProps>()([
    { name: 'ratio', type: ratios.map((r) => `'${r}'`).join(' | '), default: "'1x1'", description: 'Largura por altura.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Elemento renderizado.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
  ]),
}
export default doc
