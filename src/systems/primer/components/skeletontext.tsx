import { SkeletonText } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { jsx, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof SkeletonText>

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Estilo do texto', 'bodyMedium', [['titleLarge', 'Título G'], ['titleMedium', 'Título M'], ['bodyLarge', 'Corpo G'], ['bodyMedium', 'Corpo M'], ['bodySmall', 'Corpo P']]),
    range('lines', 'Linhas', 3, [1, 8, 1]),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(320px, 100%)' }}>
      <SkeletonText size={values.size as Props['size']} lines={Number(values.lines)} />
    </div>
  ),
  Usage: () => <Usage intro="Linhas cinzas no lugar de um texto que ainda está chegando, na mesma altura do estilo real." tips={['Experimental: importe de @primer/react/experimental.', 'Escolha o size igual ao do texto que virá.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['SkeletonText'],
      body: jsx('SkeletonText', [str('size', v.size, 'bodyMedium'), num('lines', v.lines, 1)]),
    }),
  props: propTable<Props>()([
    { name: 'size', type: "'display' | 'titleLarge' | 'bodyMedium' | …", default: "'bodyMedium'", description: 'Estilo imitado.' },
    { name: 'lines', type: 'number', default: '1', description: 'Quantidade de linhas.' },
    { name: 'maxWidth', type: 'string | number', default: '—', description: 'Largura máxima.' },
  ]),
}
export default doc
