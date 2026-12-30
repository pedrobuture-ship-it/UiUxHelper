import { SkeletonAvatar } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { flag, jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [range('size', 'Tamanho', 48, [16, 96, 4]), bool('square', 'Quadrado')],
  Preview: ({ values }) => <SkeletonAvatar size={Number(values.size)} square={values.square as boolean} />,
  Usage: () => <Usage intro="O lugar de um avatar que ainda está carregando." tips={['Experimental: importe de @primer/react/experimental.', 'Mesmo tamanho e formato do Avatar final.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['SkeletonAvatar'],
      body: jsx('SkeletonAvatar', [num('size', v.size, 20), flag('square', v.square)]),
    }),
  props: propTable<ComponentProps<typeof SkeletonAvatar>>()([
    { name: 'size', type: 'number | responsivo', default: '20', description: 'Lado em pixels.' },
    { name: 'square', type: 'boolean', default: 'false', description: 'Quadrado.' },
  ]),
}
export default doc
