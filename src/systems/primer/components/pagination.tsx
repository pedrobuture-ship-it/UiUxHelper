import { Pagination } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Pagination>

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState(1)
  const count = Number(values.pageCount)
  return (
    <Pagination
      pageCount={count}
      currentPage={Math.min(page, count)}
      onPageChange={(e, n) => (e.preventDefault(), setPage(n))}
      showPages={values.showPages as boolean}
      marginPageCount={Number(values.margin)}
      surroundingPageCount={Number(values.surrounding)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    range('pageCount', 'Total de páginas', 12, [1, 40, 1]),
    range('margin', 'Nas pontas', 1, [0, 3, 1], { prop: 'marginPageCount' }),
    range('surrounding', 'Ao redor da atual', 2, [0, 4, 1], { prop: 'surroundingPageCount' }),
    bool('showPages', 'Mostrar números', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Divide uma lista longa em páginas e deixa saltar entre elas." tips={['Dê um endereço a cada página com hrefBuilder.', 'Com poucos itens, não pagine.']} />,
  code: (v) =>
    example({
      imports: ['Pagination'],
      body: jsx('Pagination', [num('pageCount', v.pageCount), { text: 'currentPage={pagina}' }, { text: 'onPageChange={(e, n) => irPara(n)}' }, num('margin', v.margin, 1, 'marginPageCount'), num('surrounding', v.surrounding, 2, 'surroundingPageCount'), !v.showPages && { key: 'showPages', text: 'showPages={false}' }]),
      setup: [{ text: 'const [pagina, irPara] = useState(1)' }],
      extraImports: [{ text: "import { useState } from 'react'" }],
    }),
  props: propTable<Props>()([
    { name: 'pageCount', type: 'number', default: 'obrigatório', description: 'Total de páginas.' },
    { name: 'currentPage', type: 'number', default: 'obrigatório', description: 'Página atual, a partir de 1.' },
    { name: 'onPageChange', type: '(evento, n) => void', default: '—', description: 'Ao escolher.' },
    { name: 'hrefBuilder', type: '(n) => string', default: '—', description: 'Endereço de cada página.' },
    { name: 'marginPageCount', type: 'number', default: '1', description: 'Números nas pontas.' },
    { name: 'surroundingPageCount', type: 'number', default: '2', description: 'Vizinhos da atual.' },
    { name: 'showPages', type: 'boolean | responsivo', default: 'true', description: 'Só anterior e próxima quando falso.' },
  ]),
}
export default doc
