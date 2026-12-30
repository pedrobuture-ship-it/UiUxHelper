import { Table, Tag, type PrimaryTableCol, type TableProps, type TableSort } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, sizeControl, sizeDoc } from '../kit'

interface Row {
  id: number
  name: string
  area: string
  total: number
}

const ROWS: Row[] = [
  { id: 1, name: 'Ana Lima', area: 'Design', total: 12 },
  { id: 2, name: 'Bruno Reis', area: 'Engenharia', total: 31 },
  { id: 3, name: 'Carla Souza', area: 'Produto', total: 7 },
  { id: 4, name: 'Diego Alves', area: 'Engenharia', total: 24 },
  { id: 5, name: 'Elisa Prado', area: 'Design', total: 18 },
  { id: 6, name: 'Fábio Nunes', area: 'Produto', total: 2 },
]

function Demo({ values: v }: { values: Values }) {
  const [sort, setSort] = useState<TableSort>()
  const [picked, setPicked] = useState<(string | number)[]>([2])
  const [page, setPage] = useState(1)
  const order = Array.isArray(sort) ? sort[0] : sort
  const rows = order ? [...ROWS].sort((a, b) => (a.total - b.total) * (order.descending ? -1 : 1)) : ROWS
  const size = v.pagination ? 3 : rows.length
  const current = v.pagination ? page : 1

  const columns: PrimaryTableCol<Row>[] = [
    ...(v.select ? [{ colKey: 'row-select', type: 'multiple' as const, width: 46 }] : []),
    { colKey: 'name', title: 'Nome', ellipsis: true },
    { colKey: 'area', title: 'Área', cell: ({ row }) => (v.tags ? <Tag variant="light" theme="primary">{row.area}</Tag> : row.area) },
    { colKey: 'total', title: 'Tarefas', align: 'right', sorter: v.sortable as boolean },
  ]

  return (
    <div className="td-full">
      <Table
        rowKey="id"
        data={rows.slice((current - 1) * size, current * size)}
        columns={columns}
        size={v.size as TableProps['size']}
        bordered={v.bordered as boolean}
        stripe={v.stripe as boolean}
        hover={v.hover as boolean}
        showHeader={v.header as boolean}
        loading={v.loading as boolean}
        maxHeight={v.fixed ? 180 : undefined}
        sort={sort}
        onSortChange={setSort}
        selectedRowKeys={picked}
        onSelectChange={(keys) => setPicked(keys)}
        disableDataPage
        pagination={v.pagination ? { current, pageSize: size, total: ROWS.length, showPageSize: false, onCurrentChange: setPage } : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    sizeControl(),
    bool('bordered', 'Bordas', false, { prop: 'bordered' }),
    bool('stripe', 'Zebrado', false, { prop: 'stripe' }),
    bool('hover', 'Realce no mouse', true, { prop: 'hover' }),
    bool('header', 'Cabeçalho', true, { prop: 'showHeader' }),
    bool('sortable', 'Ordenar por tarefas', true, { prop: 'columns' }),
    bool('select', 'Selecionar linhas', false, { prop: 'selectedRowKeys' }),
    bool('tags', 'Etiquetas na área', false, { prop: 'columns' }),
    bool('pagination', 'Paginação', false, { prop: 'pagination' }),
    bool('fixed', 'Cabeçalho fixo (altura 180)', false, { prop: 'maxHeight' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Table organiza <b>muitos dados em linhas e colunas</b>, para comparar, ordenar, filtrar e agir.</>}
      sections={[
        {
          title: 'Poucas ações na linha',
          good: {
            caption: 'As duas mais usadas à vista.',
            node: <Table rowKey="id" size="small" data={ROWS.slice(0, 2)} columns={[{ colKey: 'name', title: 'Nome' }, { colKey: 'op', title: 'Ações', cell: () => <span className="row"><a href="#tabela" onClick={(e) => e.preventDefault()}>Editar</a><a href="#tabela" onClick={(e) => e.preventDefault()}>Excluir</a></span> }]} />,
          },
          bad: {
            caption: 'Uma fila de ações espreme os dados.',
            node: <Table rowKey="id" size="small" data={ROWS.slice(0, 2)} columns={[{ colKey: 'name', title: 'Nome' }, { colKey: 'op', title: 'Ações', cell: () => <span className="row">{['Ver', 'Editar', 'Copiar', 'Mover', 'Excluir'].map((a) => <a key={a} href="#tabela" onClick={(e) => e.preventDefault()}>{a}</a>)}</span> }]} />,
          },
        },
      ]}
      tips={['Célula com muito texto: até 3 linhas, com o resto numa dica.', 'Sem espaço, recolha as ações ou use só ícones.', 'Filtros ficam junto da tabela que filtram.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Table'],
      setup: lines(
        "const data = [{ id: 1, name: 'Ana Lima', area: 'Design', total: 12 }]",
        'const columns = [',
        !!v.select && ["  { colKey: 'row-select', type: 'multiple' as const, width: 46 },", 'select'],
        "  { colKey: 'name', title: 'Nome', ellipsis: true },",
        "  { colKey: 'area', title: 'Área' },",
        [`  { colKey: 'total', title: 'Tarefas', align: 'right' as const${v.sortable ? ', sorter: (a: { total: number }, b: { total: number }) => a.total - b.total' : ''} },`, 'sortable'],
        ']',
      ),
      body: jsx('Table', [
        line('rowKey="id"'),
        line('data={data}'),
        line('columns={columns}'),
        str('size', v.size, 'medium'),
        flag('bordered', v.bordered),
        flag('stripe', v.stripe),
        flag('hover', v.hover),
        raw('header', !v.header, 'showHeader={false}'),
        raw('pagination', v.pagination, 'pagination={{ defaultPageSize: 3, total: data.length }}'),
        raw('fixed', v.fixed, 'maxHeight={180}'),
        flag('loading', v.loading),
      ]),
    }),
  props: propTable<TableProps>()([
    { name: 'data', type: 'object[]', default: '[]', description: 'As linhas.' },
    { name: 'columns', type: 'PrimaryTableCol[]', default: '[]', description: 'As colunas: colKey, title, cell, align, sorter, filter.' },
    { name: 'rowKey', type: 'string', default: "'id'", description: 'Campo que identifica a linha.' },
    sizeDoc,
    { name: 'bordered', type: 'boolean', default: 'false', description: 'Linhas verticais e borda.' },
    { name: 'stripe', type: 'boolean', default: 'false', description: 'Fundo alternado.' },
    { name: 'hover', type: 'boolean', default: 'false', description: 'Realça a linha.' },
    { name: 'showHeader', type: 'boolean', default: 'true', description: 'Cabeçalho.' },
    { name: 'sort', type: 'TableSort', default: '—', description: 'Ordenação atual (com onSortChange).' },
    { name: 'filterValue', type: 'FilterValue', default: '—', description: 'Filtros atuais (com onFilterChange).' },
    { name: 'selectedRowKeys', type: 'Array<string | number>', default: '[]', description: 'Linhas marcadas (com onSelectChange).' },
    { name: 'pagination', type: 'PaginationProps', default: '—', description: 'Paginação no rodapé.' },
    { name: 'maxHeight', type: 'string | number', default: '—', description: 'Altura máxima, com cabeçalho fixo.' },
    { name: 'loading', type: 'TNode', default: '—', description: 'Espera sobre a tabela.' },
    { name: 'empty', type: 'TNode', default: "''", description: 'Sem linhas.' },
    { name: 'dragSort', type: "'row' | 'row-handler' | 'col' | …", default: '—', description: 'Reordenar arrastando.' },
    { name: 'expandedRow', type: 'TNode', default: '—', description: 'Detalhe que abre na linha.' },
  ]),
}

export default doc
