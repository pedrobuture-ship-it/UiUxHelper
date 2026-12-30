import { useMemo, useState } from 'react'
import { CategoricalColumn, DataTable, NumericalColumn, StringColumn, type ColumnOptions, type DataTableProps } from 'baseui/data-table'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Trip = [string, string, number]
const cities = ['Recife', 'Curitiba', 'Belém', 'Salvador', 'Natal']
const kinds = ['Carro', 'Moto', 'Bicicleta']
const rows = Array.from({ length: 500 }, (_, i) => ({ id: i, data: [`${cities[i % 5]} ${i + 1}`, kinds[i % 3], ((i * 37) % 90) + 8] as Trip }))

const columns = [
  StringColumn({ title: 'Viagem', mapDataToValue: (d: Trip) => d[0] }),
  CategoricalColumn({ title: 'Tipo', mapDataToValue: (d: Trip) => d[1] }),
  NumericalColumn({ title: 'Preço', mapDataToValue: (d: Trip) => d[2] }),
]

function Demo({ values }: { values: Values }) {
  const [sort, setSort] = useState<{ index: number; direction: 'ASC' | 'DESC' }>({ index: 0, direction: 'ASC' })
  const query = String(values.textQuery)
  const cols = useMemo(() => columns as ColumnOptions[], [])
  return (
    <div style={{ width: '100%', height: 260 }}>
      <DataTable
        columns={cols as DataTableProps['columns']}
        rows={rows}
        textQuery={query}
        loading={values.loading as boolean}
        loadingMessage="Carregando…"
        emptyMessage="Nada encontrado."
        resizableColumnWidths={values.resizableColumnWidths as boolean}
        sortIndex={sort.index}
        sortDirection={sort.direction}
        onSort={(index) => setSort({ index, direction: sort.index === index && sort.direction === 'ASC' ? 'DESC' : 'ASC' })}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [txt('textQuery', 'Buscar', ''), bool('resizableColumnWidths', 'Redimensionar colunas'), bool('loading', 'Carregando')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Tabela para muitos dados: desenha só as linhas visíveis e já traz ordenação, filtro por coluna e seleção."
      tips={['Precisa de um contêiner com altura definida.', 'Escolha o tipo da coluna: texto, número, categoria, data ou sim/não.', 'Para poucas linhas, use Table semantic, mais simples e acessível.']}
    />
  ),
  code: (v) =>
    example({
      from: 'data-table',
      imports: ['DataTable', 'NumericalColumn', 'StringColumn'],
      setup: [
        line('const columns = ['),
        line("  StringColumn({ title: 'Viagem', mapDataToValue: (d: [string, number]) => d[0] }),"),
        line("  NumericalColumn({ title: 'Preço', mapDataToValue: (d: [string, number]) => d[1] }),"),
        line(']'),
        line("const rows = [{ id: 1, data: ['Recife', 21] }, { id: 2, data: ['Belém', 15] }]"),
      ],
      body: [
        line('<div style={{ height: 260 }}>'),
        ...jsx('DataTable', [{ text: 'columns={columns}' }, { text: 'rows={rows}' }, str('textQuery', v.textQuery, ''), flag('resizableColumnWidths', v.resizableColumnWidths), flag('loading', v.loading)]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</div>'),
      ],
    }),
  props: propTable<DataTableProps>()([
    { name: 'columns', type: 'coluna[]', default: 'obrigatório', description: 'Criadas com StringColumn, NumericalColumn etc.' },
    { name: 'rows', type: '{ id, data }[]', default: 'obrigatório', description: 'As linhas.' },
    { name: 'textQuery', type: 'string', default: "''", description: 'Busca nas colunas de texto.' },
    { name: 'filters', type: 'Map', default: '—', description: 'Filtro por coluna.' },
    { name: 'sortIndex', type: 'number', default: '—', description: 'Coluna ordenada.' },
    { name: 'sortDirection', type: "'ASC' | 'DESC'", default: '—', description: 'Ordem.' },
    { name: 'onSort', type: '(índice) => void', default: '—', description: 'Clique no cabeçalho.' },
    { name: 'resizableColumnWidths', type: 'boolean', default: 'false', description: 'Colunas arrastáveis.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Espera.' },
  ]),
}
export default doc
