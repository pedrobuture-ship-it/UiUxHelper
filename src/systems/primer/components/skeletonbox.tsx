import { SkeletonBox } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, num, propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [range('width', 'Largura', 280, [40, 400, 20]), range('height', 'Altura', 80, [8, 200, 8])],
  Preview: ({ values }) => <SkeletonBox width={Number(values.width)} height={Number(values.height)} />,
  Usage: () => <Usage intro="Um retângulo que ocupa o lugar do conteúdo enquanto ele carrega." tips={['Imite o tamanho do que vai aparecer, para a página não pular.', 'Anuncie o carregamento em algum lugar: o desenho sozinho é mudo.']} />,
  code: (v) =>
    example({
      imports: ['SkeletonBox'],
      body: jsx('SkeletonBox', [num('width', v.width), num('height', v.height)]),
    }),
  props: propTable<ComponentProps<typeof SkeletonBox>>()([
    { name: 'width', type: 'string | number', default: '—', description: 'Largura.' },
    { name: 'height', type: 'string | number', default: "'1rem'", description: 'Altura.' },
    { name: 'delay', type: "'short' | 'long' | number", default: '—', description: 'Espera antes de aparecer.' },
  ]),
}
export default doc
