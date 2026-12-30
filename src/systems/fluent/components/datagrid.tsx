import {
  createTableColumn,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  type DataGridProps,
} from '@fluentui/react-components'
import { bool, choice } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

type Order = { client: string; service: string; price: number }

const orders: Order[] = [
  { client: 'Marina Souza', service: 'Formatação', price: 120 },
  { client: 'Caio Lima', service: 'Limpeza', price: 90 },
  { client: 'Bia Rocha', service: 'Rede', price: 250 },
]

const columns = [
  createTableColumn<Order>({ columnId: 'client', compare: (a, b) => a.client.localeCompare(b.client), renderHeaderCell: () => 'Cliente', renderCell: (o) => o.client }),
  createTableColumn<Order>({ columnId: 'service', compare: (a, b) => a.service.localeCompare(b.service), renderHeaderCell: () => 'Serviço', renderCell: (o) => o.service }),
  createTableColumn<Order>({ columnId: 'price', compare: (a, b) => a.price - b.price, renderHeaderCell: () => 'Valor', renderCell: (o) => `R$ ${o.price}` }),
]

function Grid({ values }: { values: Values }) {
  return (
    <DataGrid
      items={orders}
      columns={columns}
      getRowId={(o: Order) => o.client}
      size={values.size as DataGridProps['size']}
      sortable={values.sortable as boolean}
      resizableColumns={values.resizableColumns as boolean}
      selectionMode={values.selectionMode === 'none' ? undefined : (values.selectionMode as 'single' | 'multiselect')}
      aria-label="Ordens de serviço"
    >
      <DataGridHeader>
        <DataGridRow>{({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}</DataGridRow>
      </DataGridHeader>
      <DataGridBody<Order>>
        {({ item, rowId }) => (
          <DataGridRow<Order> key={rowId}>{({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}</DataGridRow>
        )}
      </DataGridBody>
    </DataGrid>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('sortable', 'Ordenável', true, { hint: 'Clique num título no resultado.' }),
    choice('selectionMode', 'Seleção', 'multiselect', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiselect', 'Várias']]),
    bool('resizableColumns', 'Colunas redimensionáveis', false, { hint: 'Arraste a borda de um título.' }),
    choice('size', 'Altura da linha', 'medium', [['extra-small', 'PP'], ['small', 'P'], ['medium', 'M']]),
  ],

  Preview: ({ values }) => (
    <div style={{ width: 'min(520px, 100%)', overflowX: 'auto' }}>
      <Grid key={`${values.selectionMode}-${values.resizableColumns}`} values={values} />
    </div>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Uma tabela <b>interativa</b>: ordenar, selecionar e redimensionar, com navegação por teclado. Para só
          exibir dados, a <b>Table</b> é mais simples.
        </>
      }
      tips={[
        'Só ligue a ordenação em colunas em que ela faz sentido.',
        'Ofereça ações para o que foi selecionado.',
        'Para milhares de linhas, pagine ou virtualize.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['createTableColumn', 'DataGrid', 'DataGridBody', 'DataGridCell', 'DataGridHeader', 'DataGridHeaderCell', 'DataGridRow'],
      setup: [
        line('type Order = { client: string; price: number }'),
        line("const orders: Order[] = [{ client: 'Marina Souza', price: 120 }]"),
        line('const columns = ['),
        line("  createTableColumn<Order>({ columnId: 'client', compare: (a, b) => a.client.localeCompare(b.client), renderHeaderCell: () => 'Cliente', renderCell: (o) => o.client }),"),
        line("  createTableColumn<Order>({ columnId: 'price', compare: (a, b) => a.price - b.price, renderHeaderCell: () => 'Valor', renderCell: (o) => o.price }),"),
        line(']'),
        line(''),
      ],
      body: jsx(
        'DataGrid',
        [
          { text: 'items={orders}' },
          { text: 'columns={columns}' },
          flag('sortable', v.sortable),
          str('selectionMode', v.selectionMode, 'none'),
          flag('resizableColumns', v.resizableColumns),
          str('size', v.size, 'medium'),
          { text: 'aria-label="Ordens de serviço"' },
        ],
        [
          line('<DataGridHeader>'),
          line('  <DataGridRow>{({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}</DataGridRow>'),
          line('</DataGridHeader>'),
          line('<DataGridBody<Order>>'),
          line('  {({ item, rowId }) => ('),
          line('    <DataGridRow<Order> key={rowId}>{({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}</DataGridRow>'),
          line('  )}'),
          line('</DataGridBody>'),
        ],
      ),
    }),

  props: propTable<DataGridProps>()([
    { name: 'items', type: 'T[]', default: '—', description: 'Dados.' },
    { name: 'columns', type: 'TableColumnDefinition<T>[]', default: '—', description: 'Colunas, com createTableColumn.' },
    { name: 'getRowId', type: '(item) => string', default: 'índice', description: 'Identifica cada linha.' },
    { name: 'sortable', type: 'boolean', default: 'false', description: 'Ordenação pelos títulos.' },
    { name: 'selectionMode', type: "'single' | 'multiselect'", default: '—', description: 'Seleção de linhas.' },
    { name: 'resizableColumns', type: 'boolean', default: 'false', description: 'Colunas ajustáveis.' },
    { name: 'size', type: "'extra-small' | 'small' | 'medium'", default: "'medium'", description: 'Altura das linhas.' },
  ]),
}

export default doc
