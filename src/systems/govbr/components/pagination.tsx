import { useState } from 'react'
import { BrPagination, type BrPaginationProps } from '@govbr-ds/react-components'
import { flag, jsx, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState(1)
  const [perPage, setPerPage] = useState(10)
  return (
    <BrPagination
      total={Number(values.total)}
      current={current}
      perPage={perPage}
      perPageOptions={[10, 20, 50]}
      onPageChange={setCurrent}
      onPerPageChange={(n) => {
        setPerPage(n)
        setCurrent(1)
      }}
      showPageNumberLinks={values.numbers as boolean}
      showTotalizers={values.totals as boolean}
      showGoToPage={values.goTo as boolean}
      disabled={values.disabled as boolean}
      itemTitleSingular="pedido"
      itemTitlePlural="pedidos"
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    range('total', 'Total de itens', 120, [10, 500, 10]),
    bool('numbers', 'Números das páginas', true, { prop: 'showPageNumberLinks' }),
    bool('totals', 'Totais', false, { prop: 'showTotalizers' }),
    bool('goTo', 'Ir para a página', false, { prop: 'showGoToPage' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', position: 'relative', textAlign: 'left', overflowX: 'clip' }}>
      <Demo key={String(values.total)} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Paginação divide <b>muitos resultados</b> em partes e mostra em qual se está.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Várias páginas: vale paginar.', node: <BrPagination total={80} current={1} perPage={10} showPageNumberLinks /> },
          bad: { caption: 'Uma página só: não mostre nada.', node: <BrPagination total={5} current={1} perPage={10} showPageNumberLinks /> },
        },
      ]}
      tips={['Mantenha filtros e ordem ao trocar de página.', 'Ofereça busca: ninguém quer folhear cem páginas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrPagination'],
      body: jsx('BrPagination', [
        num('total', v.total),
        { text: 'current={page}' },
        { text: 'perPage={10}' },
        { text: 'onPageChange={setPage}' },
        !!v.numbers && { key: 'numbers', text: 'showPageNumberLinks' },
        !!v.totals && { key: 'totals', text: 'showTotalizers' },
        !!v.goTo && { key: 'goTo', text: 'showGoToPage' },
        flag('disabled', v.disabled),
      ]),
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [{ text: 'const [page, setPage] = useState(1)' }],
    }),
  props: propTable<BrPaginationProps>()([
    { name: 'total', type: 'number', default: '—', description: 'Total de itens.' },
    { name: 'current', type: 'number', default: '1', description: 'Página atual.' },
    { name: 'perPage', type: 'number', default: '—', description: 'Itens por página.' },
    { name: 'onPageChange', type: '(page: number) => void', default: '—', description: 'Chamado ao trocar.' },
    { name: 'showPageNumberLinks', type: 'boolean', default: '—', description: 'Números clicáveis.' },
    { name: 'showTotalizers', type: 'boolean', default: '—', description: '"1–10 de 120".' },
    { name: 'showGoToPage', type: 'boolean', default: '—', description: 'Salto para uma página.' },
  ]),
}

export default doc
