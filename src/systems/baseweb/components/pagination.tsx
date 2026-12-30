import { useState } from 'react'
import { Pagination, type PaginationProps } from 'baseui/pagination'
import { jsx, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState(1)
  const total = Number(values.numPages)
  return (
    <Pagination
      numPages={total}
      currentPage={Math.min(page, total)}
      onPageChange={({ nextPage }) => setPage(Math.min(Math.max(nextPage, 1), total))}
      size={values.size as PaginationProps['size']}
      labels={{ prevButton: 'Anterior', nextButton: 'Próxima', preposition: 'de' }}
    />
  )
}

const doc: ComponentDoc = {
  controls: [range('numPages', 'Páginas', 12, [1, 50, 1]), choice('size', 'Tamanho', 'default', [['mini', 'Mini'], ['compact', 'P'], ['default', 'M'], ['large', 'G']])],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Divide uma lista longa em páginas, com botões e um seletor de página." tips={['Mantenha o filtro e a ordem ao trocar de página.', 'Com uma página só, esconda a paginação.']} />,
  code: (v) =>
    example({
      from: 'pagination',
      imports: ['Pagination'],
      extraImports: [useStateImport],
      setup: [state('page', '1')],
      body: jsx('Pagination', [
        num('numPages', v.numPages),
        { text: 'currentPage={page}' },
        { text: `onPageChange={({ nextPage }) => setPage(Math.min(Math.max(nextPage, 1), ${v.numPages}))}` },
        str('size', v.size, 'default'),
        { text: "labels={{ prevButton: 'Anterior', nextButton: 'Próxima', preposition: 'de' }}" },
      ]),
    }),
  props: propTable<PaginationProps>()([
    { name: 'numPages', type: 'number', default: 'obrigatório', description: 'Total.' },
    { name: 'currentPage', type: 'number', default: 'obrigatório', description: 'Página atual, a partir de 1.' },
    { name: 'onPageChange', type: '({ nextPage, prevPage }) => void', default: '—', description: 'Troca. Confira os limites.' },
    { name: 'labels', type: 'objeto', default: 'em inglês', description: 'Textos dos botões.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Tamanho.' },
  ]),
}
export default doc
