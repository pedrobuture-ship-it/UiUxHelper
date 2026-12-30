import { PaginationNav, type PaginationNavProps } from '@carbon/react'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [range('totalItems', 'Páginas', 12, [2, 40, 1]), range('itemsShown', 'Visíveis', 7, [4, 10, 1], { prop: 'itemsShown' }), choice('size', 'Tamanho', 'lg', ['sm', 'md', 'lg']), bool('loop', 'Voltar ao começo')],
  Preview: ({ values }) => <PaginationNav key={`${values.totalItems}`} totalItems={Number(values.totalItems)} itemsShown={Number(values.itemsShown)} size={values.size as PaginationNavProps['size']} loop={values.loop as boolean} />,
  Usage: () => <Usage intro="Navegação numerada entre páginas de conteúdo, sem escolha de itens por página. Para tabelas, use Pagination." tips={['Deixe a página atual na URL, para o link poder ser compartilhado.']} />,
  code: (v) => example({ imports: ['PaginationNav'], body: jsx('PaginationNav', [num('totalItems', v.totalItems), num('itemsShown', v.itemsShown, 10), str('size', v.size, 'lg'), flag('loop', v.loop)]) }),
  props: propTable<PaginationNavProps>()([
    { name: 'totalItems', type: 'number', default: '—', description: 'Quantas páginas.' },
    { name: 'itemsShown', type: 'number', default: '10', description: 'Botões visíveis.' },
    { name: 'page', type: 'number', default: '0', description: 'Índice atual, a partir de zero.' },
    { name: 'onChange', type: '(index: number) => void', default: '—', description: 'Ao mudar.' },
    { name: 'loop', type: 'boolean', default: 'false', description: 'Da última volta à primeira.' },
  ]),
}
export default doc
