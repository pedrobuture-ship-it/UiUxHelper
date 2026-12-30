import { useState } from 'react'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Table, proportional, useTableSelection, useTableSelectionState, useTableSortable, useTableSortableState, type TableProps } from '@astryxdesign/core/Table'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { orders } from '../data'
import { example, useStateImport } from '../kit'

type Order = (typeof orders)[number]

const dots = { Pago: 'success', Pendente: 'warning', Cancelado: 'error' } as const

function Demo({ values }: { values: Values }) {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())
  const { sortedData, sortConfig } = useTableSortableState<Order>({ data: values.empty ? [] : [...orders] })
  const sort = useTableSortable<Order>(sortConfig)
  const { selectionConfig } = useTableSelectionState<Order>({ data: sortedData, idKey: (o) => String(o.id), selectedKeys, setSelectedKeys })
  const selection = useTableSelection<Order>(selectionConfig)
  return (
    <div style={{ width: '100%', maxWidth: 620 }}>
      <Table<Order>
        data={sortedData}
        idKey="id"
        density={values.density as TableProps<Order>['density']}
        dividers={values.dividers as TableProps<Order>['dividers']}
        isStriped={values.isStriped as boolean}
        hasHover={values.hasHover as boolean}
        plugins={{ ...(values.sortable ? { sort } : {}), ...(values.selectable ? { selection } : {}) }}
        columns={[
          { key: 'id', header: 'Pedido', width: proportional(1, { minWidth: 104 }), sortable: values.sortable as boolean },
          { key: 'cliente', header: 'Cliente', width: proportional(2, { minWidth: 100 }), sortable: values.sortable as boolean },
          {
            key: 'status',
            header: 'Situação',
            width: proportional(2, { minWidth: 100 }),
            renderCell: (o) => (
              <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <StatusDot variant={dots[o.status as keyof typeof dots]} label={o.status} />
                {o.status}
              </span>
            ),
          },
          { key: 'valor', header: 'Valor', width: proportional(1, { minWidth: 96 }), align: 'end', sortable: values.sortable as boolean, renderCell: (o) => o.valor.toFixed(2).replace('.', ',') },
        ]}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    choice('dividers', 'Divisórias', 'rows', [['rows', 'Linhas'], ['columns', 'Colunas'], ['grid', 'Grade'], ['none', 'Nenhuma']]),
    bool('isStriped', 'Zebrada'),
    bool('hasHover', 'Realçar ao apontar', true),
    bool('sortable', 'Ordenar', true, { prop: 'useTableSortable' }),
    bool('selectable', 'Selecionar', false, { prop: 'useTableSelection' }),
    bool('empty', 'Sem dados', false, { prop: 'data' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Table mostra <b>registros com as mesmas colunas</b>, com ordenação, seleção e paginação como complementos.</>}
      sections={[
        {
          title: 'Estado numa coluna',
          good: { caption: 'Ponto colorido com texto: chama atenção só onde precisa.', node: <div className="row"><StatusDot variant="success" label="Pago" /> Pago</div> },
          bad: { caption: 'Selos cheios em todas as linhas competem com os dados.', node: <div className="row">[ PAGO ] [ PAGO ] [ PAGO ] [ PAGO ]</div> },
        },
      ]}
      tips={['Para abrir uma linha, ponha um Link na célula principal.', 'Com filtros, escreva um emptyState que diga como voltar.', 'No celular, considere mostrar os dados como List.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Table', 'proportional', ...(v.sortable ? ['useTableSortable', 'useTableSortableState'] : []), ...(v.selectable ? ['useTableSelection', 'useTableSelectionState'] : [])],
      extraImports: [
        !!v.selectable && useStateImport,
        '',
        "type Pedido = { id: number; cliente: string; valor: number }",
        line(v.empty ? 'const pedidos: Pedido[] = []' : "const pedidos: Pedido[] = [{ id: 1041, cliente: 'Ana Prado', valor: 189.9 }]", 'empty'),
      ],
      setup: [
        !!v.sortable && line('const { sortedData, sortConfig } = useTableSortableState<Pedido>({ data: pedidos })', 'sortable'),
        !!v.sortable && line('const sort = useTableSortable<Pedido>(sortConfig)', 'sortable'),
        !!v.selectable && line('const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())', 'selectable'),
        !!v.selectable && line(`const { selectionConfig } = useTableSelectionState<Pedido>({ data: ${v.sortable ? 'sortedData' : 'pedidos'}, idKey: (p) => String(p.id), selectedKeys, setSelectedKeys })`, 'selectable'),
        !!v.selectable && line('const selection = useTableSelection<Pedido>(selectionConfig)', 'selectable'),
        (!!v.sortable || !!v.selectable) && '',
      ],
      body: jsx('Table<Pedido>', [
        line(`data={${v.sortable ? 'sortedData' : 'pedidos'}}`, 'sortable'),
        line('idKey="id"'),
        str('density', v.density, 'balanced'),
        str('dividers', v.dividers, 'rows'),
        flag('isStriped', v.isStriped),
        flag('hasHover', v.hasHover),
        (!!v.sortable || !!v.selectable) && line(`plugins={{ ${[v.sortable && 'sort', v.selectable && 'selection'].filter(Boolean).join(', ')} }}`, v.selectable ? 'selectable' : 'sortable'),
        line('columns={['),
        line(`  { key: 'cliente', header: 'Cliente', width: proportional(2)${v.sortable ? ', sortable: true' : ''} },`, 'sortable'),
        line("  { key: 'valor', header: 'Valor', width: proportional(1), align: 'end' },"),
        line(']}'),
      ]),
    }),
  props: propTable<TableProps<Order>>()([
    { name: 'data', type: 'T[]', default: '—', description: 'Linhas.' },
    { name: 'columns', type: 'TableColumn<T>[]', default: '—', description: 'key, header, width, align, renderCell, sortable.' },
    { name: 'idKey', type: 'chave | função', default: '—', description: 'Identidade da linha.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Altura.' },
    { name: 'dividers', type: "'rows' | 'columns' | 'grid' | 'none'", default: "'rows'", description: 'Linhas entre células.' },
    { name: 'isStriped', type: 'boolean', default: 'false', description: 'Zebra.' },
    { name: 'hasHover', type: 'boolean', default: 'false', description: 'Realce ao apontar.' },
    { name: 'plugins', type: 'Record<string, TablePlugin>', default: '—', description: 'Ordenar, selecionar, paginar…' },
    { name: 'textOverflow', type: "'wrap' | 'truncate'", default: "'wrap'", description: 'Texto longo.' },
    { name: 'emptyState', type: 'ReactNode | false', default: 'EmptyState', description: 'Quando não há linhas.' },
  ]),
}

export default doc
