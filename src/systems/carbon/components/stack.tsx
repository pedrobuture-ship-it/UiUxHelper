import { Stack, type StackProps } from '@carbon/react'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [range('gap', 'Espaço', 5, [1, 13, 1], { hint: 'Índice da escala: 1 = 2px, 3 = 8px, 5 = 16px, 7 = 32px.' }), choice('orientation', 'Direção', 'vertical', [['vertical', 'Coluna'], ['horizontal', 'Linha']])],
  Preview: ({ values }) => (
    <Stack gap={Number(values.gap)} orientation={values.orientation as StackProps['orientation']}>
      {['Um', 'Dois', 'Três'].map((t) => (
        <div key={t} style={{ background: 'var(--cds-layer-02)', padding: '6px 16px' }}>{t}</div>
      ))}
    </Stack>
  ),
  Usage: () => <Usage intro="Empilha elementos com o espaçamento da escala do Carbon, sem escrever margens. HStack e VStack são atalhos." tips={['Prefira um índice da escala a um valor em px.']} />,
  code: (v) => example({ imports: ['Stack'], body: jsx('Stack', [num('gap', v.gap), str('orientation', v.orientation, 'vertical')], [line('<div>Um</div>'), line('<div>Dois</div>')]) }),
  props: propTable<StackProps>()([
    { name: 'gap', type: 'number (1–13) | string', default: '0', description: 'Espaço entre os filhos.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'vertical'", description: 'Direção.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Elemento renderizado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Itens.' },
  ]),
}
export default doc
