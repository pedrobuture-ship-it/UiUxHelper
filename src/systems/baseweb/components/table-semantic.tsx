import { useState } from 'react'
import { TableBuilder, TableBuilderColumn, type TableBuilderProps } from 'baseui/table-semantic'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Trip = { city: string; km: number; price: number }
const trips: Trip[] = [
  { city: 'Recife', km: 8, price: 21.5 },
  { city: 'Curitiba', km: 14, price: 33.9 },
  { city: 'Belém', km: 5, price: 15.2 },
]

function Demo({ values }: { values: Values }) {
  const [sort, setSort] = useState<{ column: keyof Trip; order: 'ASC' | 'DESC' }>({ column: 'city', order: 'ASC' })
  const rows = [...trips].sort((a, b) => (a[sort.column] < b[sort.column] ? -1 : 1) * (sort.order === 'ASC' ? 1 : -1))
  return (
    <div style={{ width: 420, maxWidth: '100%' }}>
      <TableBuilder
        data={values.empty ? [] : rows}
        divider={values.divider as TableBuilderProps<Trip>['divider']}
        size={values.size as TableBuilderProps<Trip>['size']}
        isLoading={values.isLoading as boolean}
        loadingMessage="Carregando…"
        emptyMessage="Nenhuma viagem."
        sortColumn={sort.column}
        sortOrder={sort.order}
        onSort={(id) => setSort({ column: id as keyof Trip, order: sort.column === id && sort.order === 'ASC' ? 'DESC' : 'ASC' })}
      >
        <TableBuilderColumn id="city" header="Cidade" sortable>
          {(row: Trip) => row.city}
        </TableBuilderColumn>
        <TableBuilderColumn id="km" header="Distância" numeric sortable>
          {(row: Trip) => `${row.km} km`}
        </TableBuilderColumn>
        <TableBuilderColumn id="price" header="Preço" numeric sortable>
          {(row: Trip) => row.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </TableBuilderColumn>
      </TableBuilder>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Densidade', 'default', [['compact', 'Compacta'], ['default', 'Padrão'], ['spacious', 'Ampla']]),
    choice('divider', 'Linhas', 'horizontal', [['horizontal', 'Horizontais'], ['vertical', 'Verticais'], ['grid', 'Grade'], ['clean', 'Nenhuma']]),
    bool('empty', 'Vazia', false, { prop: 'data' }),
    bool('isLoading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="A tabela indicada para a maioria dos casos. Usa os elementos de tabela do HTML e aceita ordenação."
      tips={['Alinhe números à direita com numeric.', 'Diga o que fazer quando a tabela estiver vazia.', 'Para milhares de linhas, com filtro e seleção, veja Data table.']}
    />
  ),
  code: (v) =>
    example({
      from: 'table-semantic',
      imports: ['TableBuilder', 'TableBuilderColumn'],
      setup: [{ key: 'empty', text: v.empty ? 'const data: { city: string; km: number }[] = []' : "const data = [{ city: 'Recife', km: 8 }, { city: 'Curitiba', km: 14 }]" }],
      body: [
        line('<TableBuilder'),
        line('  data={data}'),
        ...[
          v.size !== 'default' && { key: 'size', text: `  size="${v.size}"` },
          v.divider !== 'horizontal' && { key: 'divider', text: `  divider="${v.divider}"` },
          !!v.isLoading && { key: 'isLoading', text: '  isLoading' },
        ].filter((l) => !!l),
        line('  emptyMessage="Nenhuma viagem."'),
        line('>'),
        line('  <TableBuilderColumn header="Cidade">{(row: { city: string }) => row.city}</TableBuilderColumn>'),
        line('  <TableBuilderColumn header="Distância" numeric>{(row: { km: number }) => `${row.km} km`}</TableBuilderColumn>'),
        line('</TableBuilder>'),
      ],
    }),
  props: propTable<TableBuilderProps<Trip>>()([
    { name: 'data', type: 'linha[]', default: 'obrigatório', description: 'As linhas.' },
    { name: 'children', type: 'TableBuilderColumn[]', default: '—', description: 'As colunas.' },
    { name: 'divider', type: 'DIVIDER', default: "'horizontal'", description: 'Linhas entre células.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Densidade.' },
    { name: 'sortColumn', type: 'string', default: '—', description: 'Coluna ordenada.' },
    { name: 'sortOrder', type: "'ASC' | 'DESC'", default: '—', description: 'Ordem.' },
    { name: 'onSort', type: '(id) => void', default: '—', description: 'Clique no cabeçalho.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Espera.' },
    { name: 'emptyMessage', type: 'nó', default: '—', description: 'Texto da tabela vazia.' },
  ]),
}
export default doc
