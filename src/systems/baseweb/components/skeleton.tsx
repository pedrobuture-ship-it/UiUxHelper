import { Skeleton } from 'baseui/skeleton'
import type { ComponentProps } from 'react'
import { flag, jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [range('rows', 'Linhas', 3, [0, 6, 1], { hint: 'Com zero, vira um bloco só.' }), range('height', 'Altura (px)', 100, [40, 200, 10]), bool('animation', 'Brilho', true)],
  Preview: ({ values }) => <Skeleton rows={Number(values.rows)} height={`${values.height}px`} width="280px" animation={values.animation as boolean} />,
  Usage: () => <Usage intro="Desenho da tela antes de o conteúdo chegar, com o tamanho aproximado do que vem." tips={['Imite a forma do conteúdo, para nada pular.', 'Para esperas muito curtas, não mostre nada.', 'Avise os leitores de tela com aria-busy na região.']} />,
  code: (v) =>
    example({ from: 'skeleton', imports: ['Skeleton'], body: jsx('Skeleton', [num('rows', v.rows, 0), { key: 'height', text: `height="${v.height}px"` }, { text: 'width="280px"' }, flag('animation', v.animation)]) }),
  props: propTable<ComponentProps<typeof Skeleton>>()([
    { name: 'rows', type: 'number', default: '0', description: 'Linhas de texto simuladas.' },
    { name: 'width', type: 'string', default: '—', description: 'Largura.' },
    { name: 'height', type: 'string', default: '—', description: 'Altura.' },
    { name: 'animation', type: 'boolean', default: 'false', description: 'Brilho que passa.' },
    { name: 'autoSizeRows', type: 'boolean', default: 'false', description: 'Divide a altura entre as linhas.' },
  ]),
}
export default doc
