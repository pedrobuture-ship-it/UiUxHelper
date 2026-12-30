import { useState } from 'react'
import { Pagination, type PaginationProps } from '@astryxdesign/core/Pagination'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  return (
    <Pagination
      page={page}
      onChange={setPage}
      variant={values.variant as PaginationProps['variant']}
      totalItems={Number(values.totalItems)}
      pageSize={pageSize}
      pageSizeOptions={values.pageSizeOptions ? [10, 25, 50] : undefined}
      onPageSizeChange={setPageSize}
      siblingCount={Number(values.siblingCount)}
      hasFirstLast={values.hasFirstLast as boolean}
      size={values.size as 'sm' | 'md'}
      isDisabled={values.isDisabled as boolean}
      pageLabel="Página"
      label="Páginas de resultados"
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Formato', 'pages', [['pages', 'Números'], ['count', 'Contagem'], ['compact', 'Compacto'], ['dots', 'Pontos'], ['input', 'Digitar'], ['none', 'Só setas']]),
    range('totalItems', 'Itens', 120, [10, 500, 10]),
    range('siblingCount', 'Vizinhas', 1, [0, 3, 1]),
    choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]),
    bool('pageSizeOptions', 'Itens por página'),
    bool('hasFirstLast', 'Primeira e última'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Pagination divide uma lista longa em <b>páginas</b> e fica logo abaixo do conteúdo.</>}
      sections={[
        {
          title: 'Quantas páginas',
          good: { caption: 'Há mais do que cabe de uma vez.', node: <Pagination page={2} onChange={() => {}} totalPages={8} size="sm" label="Exemplo certo" /> },
          bad: { caption: 'Pontos com dezenas de páginas viram alvos minúsculos.', node: <Pagination page={2} onChange={() => {}} totalPages={30} variant="dots" label="Exemplo errado" /> },
        },
      ]}
      tips={['Se cada página tem endereço, passe getPageHref para os controles virarem links.', 'Com uma página só, não mostre.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Pagination'],
      extraImports: [useStateImport],
      setup: ['const [page, setPage] = useState(1)', !!v.pageSizeOptions && line('const [pageSize, setPageSize] = useState(10)', 'pageSizeOptions'), ''],
      body: jsx('Pagination', [
        line('page={page}'),
        line('onChange={setPage}'),
        str('variant', v.variant, 'pages'),
        num('totalItems', v.totalItems),
        num('siblingCount', v.siblingCount, 1),
        str('size', v.size, 'md'),
        flag('pageSizeOptions', v.pageSizeOptions, 'pageSize={pageSize} pageSizeOptions={[10, 25, 50]} onPageSizeChange={setPageSize}'),
        flag('hasFirstLast', v.hasFirstLast),
        flag('isDisabled', v.isDisabled),
        v.variant === 'input' && line('pageLabel="Página"', 'variant'),
      ]),
    }),
  props: propTable<PaginationProps>()([
    { name: 'page', type: 'number', default: '—', description: 'Página atual, a partir de 1.' },
    { name: 'onChange', type: '(page) => void', default: '—', description: 'Troca de página.' },
    { name: 'variant', type: "'pages' | 'count' | 'compact' | 'dots' | 'input' | 'none'", default: "'pages'", description: 'O que fica entre as setas.' },
    { name: 'totalItems', type: 'number', default: '—', description: 'Total de itens.' },
    { name: 'totalPages', type: 'number', default: '—', description: 'Total de páginas.' },
    { name: 'hasMore', type: 'boolean', default: '—', description: 'Há mais, sem saber o total.' },
    { name: 'pageSize', type: 'number', default: '10', description: 'Itens por página.' },
    { name: 'pageSizeOptions', type: 'number[]', default: '—', description: 'Mostra o seletor de tamanho.' },
    { name: 'siblingCount', type: 'number', default: '1', description: 'Números de cada lado do atual.' },
    { name: 'hasFirstLast', type: 'boolean', default: 'depende do formato', description: 'Botões de primeira e última.' },
    { name: 'getPageHref', type: '(page) => string', default: '—', description: 'Transforma os controles em links.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho.' },
  ]),
}

export default doc
