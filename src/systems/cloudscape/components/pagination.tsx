import { useState } from 'react'
import Pagination, { type PaginationProps } from '@cloudscape-design/components/pagination'
import { line, num, jsx, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState(1)
  const pages = values.pages as number
  return (
    <Pagination
      currentPageIndex={Math.min(page, pages)}
      pagesCount={pages}
      onChange={({ detail }) => setPage(detail.currentPageIndex)}
      openEnd={values.openEnd as boolean}
      pagesVariant={values.compact ? 'compact' : 'normal'}
      jumpToPage={values.jump ? {} : undefined}
      disabled={values.disabled as boolean}
      ariaLabels={{ nextPageLabel: 'Próxima página', previousPageLabel: 'Página anterior', pageLabel: (n) => `Página ${n}`, paginationLabel: 'Páginas' }}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    range('pages', 'Total de páginas', 12, [1, 30, 1], { prop: 'pagesCount' }),
    bool('openEnd', 'Total desconhecido', false, { prop: 'openEnd' }),
    bool('compact', 'Compacta', false, { prop: 'pagesVariant' }),
    bool('jump', 'Ir para a página', false, { prop: 'jumpToPage' }),
    bool('disabled', 'Desativada'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Divide uma <b>coleção grande</b> em páginas, em tabelas, cartões e listas. Com muitas páginas, ofereça o salto
          direto.
        </>
      }
      sections={[
        {
          title: 'Muitas páginas',
          good: { caption: 'Acima de 9 páginas, o salto ajuda.', node: <Demo values={{ pages: 30, jump: true }} /> },
          bad: { caption: 'Avançar uma a uma cansa.', node: <Demo values={{ pages: 30, compact: true }} /> },
        },
      ]}
      tips={['Se a coleção cresce conforme se carrega, use openEnd.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Pagination'],
      extraImports: [useStateImport],
      setup: [line('const [page, setPage] = useState(1)'), line('')],
      body: jsx('Pagination', [
        { text: 'currentPageIndex={page}' },
        num('pages', v.pages, undefined, 'pagesCount'),
        { text: 'onChange={({ detail }) => setPage(detail.currentPageIndex)}' },
        on('openEnd', v.openEnd, 'openEnd'),
        on('compact', v.compact, 'pagesVariant="compact"'),
        on('jump', v.jump, 'jumpToPage={{}}'),
        on('disabled', v.disabled, 'disabled'),
      ]),
    }),
  props: propTable<PaginationProps>()([
    { name: 'currentPageIndex', type: 'number', default: '—', description: 'Página atual, a partir de 1.' },
    { name: 'pagesCount', type: 'number', default: '—', description: 'Total de páginas.' },
    { name: 'onChange', type: '({ detail: { currentPageIndex } }) => void', default: '—', description: 'Página escolhida.' },
    { name: 'openEnd', type: 'boolean', default: '—', description: 'Há mais páginas além do total.' },
    { name: 'pagesVariant', type: "'normal' | 'compact'", default: "'normal'", description: 'Formato dos números.' },
    { name: 'jumpToPage', type: '{ isLoading?; hasError? }', default: '—', description: 'Campo para ir a uma página.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'ariaLabels', type: 'PaginationProps.Labels', default: '—', description: 'Nomes dos botões.' },
  ]),
}

export default doc
