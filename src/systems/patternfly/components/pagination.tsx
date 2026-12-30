import { useState } from 'react'
import { Pagination, PaginationVariant, type PaginationProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { example, lines, state, useStateImport } from '../kit'
import { paginationTitles } from './toolbar'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)
  const appendTo = useAppendTo()
  const count = Number(values.itemCount)
  return (
    <div className="ptf-full">
      <Pagination
        widgetId="pf-pag"
        itemCount={values.indeterminate ? undefined : count}
        toggleTemplate={values.indeterminate ? ({ firstIndex, lastIndex }) => <><b>{firstIndex} a {lastIndex}</b> de muitos</> : undefined}
        perPage={perPage}
        page={page}
        onSetPage={(_, p) => setPage(p)}
        onPerPageSelect={(_, n, p) => {
          setPerPage(n)
          setPage(p)
        }}
        perPageOptions={[10, 20, 50].map((n) => ({ title: String(n), value: n }))}
        variant={values.variant === 'bottom' ? PaginationVariant.bottom : PaginationVariant.top}
        isCompact={values.isCompact as boolean}
        isDisabled={values.isDisabled as boolean}
        titles={paginationTitles}
        menuAppendTo={appendTo}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Posição', 'top', [['top', 'Em cima'], ['bottom', 'Embaixo']], { prop: 'variant' }),
    range('itemCount', 'Total de itens', 230, [0, 500, 10], { prop: 'itemCount' }),
    bool('isCompact', 'Compacta', false, { prop: 'isCompact' }),
    bool('indeterminate', 'Total desconhecido', false),
    bool('isDisabled', 'Desativada', false, { prop: 'isDisabled' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.itemCount}-${values.indeterminate}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Divide uma lista, tabela ou grade longa em <b>páginas</b>, com a escolha de quantos itens mostrar.
        </>
      }
      sections={[
        {
          title: 'Espaço apertado',
          good: { caption: 'Compacta: anterior, próxima e itens por página.', node: <Demo values={{ variant: 'top', itemCount: 230, isCompact: true }} /> },
          bad: { caption: 'A completa num espaço estreito disputa lugar com filtros e ações.', node: <div style={{ width: 300, overflow: 'hidden' }}><Demo values={{ variant: 'top', itemCount: 230 }} /></div> },
        },
      ]}
      tips={[
        'Em cima, alinhada à direita; embaixo, logo depois do conteúdo (no celular, fixa e mais enxuta).',
        'No celular, não use a completa em cima e embaixo ao mesmo tempo.',
        'Se contar o total custar caro, mostre que há “muitos” em vez de inventar um número.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Pagination', 'PaginationVariant'],
      extraImports: [useStateImport],
      setup: [state('page', '1'), state('perPage', '10')],
      body: jsx('Pagination', lines(
        !v.indeterminate && [`itemCount={${v.itemCount}}`, 'itemCount'],
        !!v.indeterminate && ['toggleTemplate={({ firstIndex, lastIndex }) => <>{firstIndex} a {lastIndex} de muitos</>}', 'indeterminate'],
        'page={page}',
        'perPage={perPage}',
        'onSetPage={(_, p) => setPage(p)}',
        'onPerPageSelect={(_, n, p) => {',
        '  setPerPage(n)',
        '  setPage(p)',
        '}}',
        [`variant={PaginationVariant.${v.variant}}`, 'variant'],
        !!v.isCompact && ['isCompact', 'isCompact'],
        !!v.isDisabled && ['isDisabled', 'isDisabled'],
        "titles={{ items: 'itens', itemsPerPage: 'Itens por página', perPageSuffix: 'por página', ofWord: 'de' }}",
      )),
    }),
  props: propTable<PaginationProps>()([
    { name: 'itemCount', type: 'number', default: '—', description: 'Total de itens.' },
    { name: 'page', type: 'number', default: '1', description: 'Página atual.' },
    { name: 'perPage', type: 'number', default: '20', description: 'Itens por página.' },
    { name: 'onSetPage', type: '(event, page) => void', default: '—', description: 'Mudança de página.' },
    { name: 'onPerPageSelect', type: '(event, perPage, page) => void', default: '—', description: 'Mudança da quantidade por página.' },
    { name: 'variant', type: 'PaginationVariant', default: "'top'", description: 'Em cima ou embaixo (muda para onde o menu abre).' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Só anterior e próxima.' },
    { name: 'toggleTemplate', type: 'string | (props) => ReactElement', default: '—', description: 'Texto do resumo (“1 a 10 de 230”).' },
    { name: 'titles', type: 'PaginationTitles', default: '—', description: 'Os textos, para traduzir.' },
  ]),
}

export default doc
