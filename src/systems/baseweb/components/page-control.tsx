import { useState } from 'react'
import { PageControl, type PageControlProps } from 'baseui/page-control'
import { flag, jsx, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState(1)
  const total = Number(values.numPages)
  const current = Math.min(page, total)
  return (
    <div style={{ textAlign: 'center' }}>
      <p>Foto {current} de {total}</p>
      <PageControl aria-label="Fotos" numPages={total} currentPage={current} onPageChange={({ nextPage }) => setPage(nextPage)} kind={values.kind as PageControlProps['kind']} disabled={values.disabled as boolean} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('numPages', 'Páginas', 5, [2, 12, 1]),
    choice('kind', 'Tipo', 'default', [['default', 'Padrão'], ['backgroundProtection', 'Com fundo', 'Para ficar sobre uma foto.']]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Pontinhos que mostram a posição num carrossel curto e permitem ir a outro item." tips={['Para muitas páginas ou resultados, use Pagination.', 'Mostre também a posição em texto quando ela importar.']} />,
  code: (v) =>
    example({
      from: 'page-control',
      imports: ['PageControl'],
      extraImports: [useStateImport],
      setup: [state('page', '1')],
      body: jsx('PageControl', [{ text: 'aria-label="Fotos"' }, num('numPages', v.numPages), { text: 'currentPage={page}' }, { text: 'onPageChange={({ nextPage }) => setPage(nextPage)}' }, str('kind', v.kind, 'default'), flag('disabled', v.disabled)]),
    }),
  props: propTable<PageControlProps>()([
    { name: 'numPages', type: 'number', default: 'obrigatório', description: 'Total.' },
    { name: 'currentPage', type: 'number', default: 'obrigatório', description: 'Posição, a partir de 1.' },
    { name: 'onPageChange', type: '({ nextPage }) => void', default: '—', description: 'Clique em um ponto.' },
    { name: 'kind', type: 'KIND', default: "'default'", description: 'Cor conforme o fundo.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
