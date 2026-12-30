import { DataTable, Pagination, Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow, TableSelectAll, TableSelectRow, TableToolbar, TableToolbarContent, TableToolbarSearch, type DataTableProps } from '@carbon/react'
import { useState, type ChangeEvent } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const headers = [
  { key: 'name', header: 'Cliente' },
  { key: 'plan', header: 'Plano' },
  { key: 'value', header: 'Valor (R$)' },
]
const rows = [
  { id: '1', name: 'Padaria Sol', plan: 'Pro', value: '189' },
  { id: '2', name: 'Oficina Norte', plan: 'Grátis', value: '0' },
  { id: '3', name: 'Clínica Vale', plan: 'Empresa', value: '890' },
  { id: '4', name: 'Studio Lua', plan: 'Pro', value: '189' },
  { id: '5', name: 'Mercado Ipê', plan: 'Pro', value: '189' },
]

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState({ page: 1, pageSize: 3 })
  const visible = values.paginate ? rows.slice((page.page - 1) * page.pageSize, page.page * page.pageSize) : rows
  return (
    <div style={{ width: '100%', maxWidth: 520, textAlign: 'left' }}>
      <DataTable rows={visible} headers={headers} isSortable={values.isSortable as boolean} useZebraStyles={values.useZebraStyles as boolean} size={values.size as 'md'}>
        {({ rows, headers, getTableProps, getHeaderProps, getRowProps, getSelectionProps, onInputChange, getTableContainerProps, getToolbarProps }) => (
          <TableContainer title={String(values.title)} {...getTableContainerProps()}>
            {values.search ? (
              <TableToolbar {...getToolbarProps()}>
                <TableToolbarContent>
                  <TableToolbarSearch persistent onChange={(e) => onInputChange(e as ChangeEvent<HTMLInputElement>)} placeholder="Filtrar" />
                </TableToolbarContent>
              </TableToolbar>
            ) : null}
            <Table {...getTableProps()}>
              <TableHead>
                <TableRow>
                  {values.selectable ? <TableSelectAll {...getSelectionProps()} /> : null}
                  {headers.map((h) => {
                    const { key, ...props } = getHeaderProps({ header: h })
                    return (
                      <TableHeader key={key} {...props}>
                        {h.header}
                      </TableHeader>
                    )
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => {
                  const { key, ...props } = getRowProps({ row })
                  return (
                    <TableRow key={key} {...props}>
                      {values.selectable ? <TableSelectRow {...getSelectionProps({ row })} /> : null}
                      {row.cells.map((cell) => (
                        <TableCell key={cell.id}>{cell.value}</TableCell>
                      ))}
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DataTable>
      {values.paginate ? <Pagination page={page.page} pageSize={page.pageSize} pageSizes={[3, 5]} totalItems={rows.length} onChange={setPage} itemsPerPageText="Por página" /> : null}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Clientes', { prop: false }),
    choice('size', 'Altura das linhas', 'md', ['xs', 'sm', 'md', 'lg', 'xl']),
    bool('isSortable', 'Ordenável', true),
    bool('useZebraStyles', 'Zebrada'),
    bool('selectable', 'Seleção', false, { prop: false }),
    bool('search', 'Filtro', false, { prop: false }),
    bool('paginate', 'Paginação', false, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Tabela com ordenação, seleção, barra de ferramentas e paginação. O DataTable cuida do estado; você desenha a marcação com as funções get*Props." tips={['Alinhe números à direita ou mantenha a mesma quantidade de casas.', 'Sem resultados no filtro, diga isso e ofereça limpar.', 'Enquanto carrega, use DataTableSkeleton.']} />,
  code: (v) =>
    example({
      imports: ['DataTable', 'Table', 'TableBody', 'TableCell', 'TableHead', 'TableHeader', 'TableRow'],
      setup: [line("const headers = [{ key: 'name', header: 'Cliente' }]"), line("const rows = [{ id: '1', name: 'Padaria Sol' }]")],
      body: jsx('DataTable', [{ text: 'rows={rows}' }, { text: 'headers={headers}' }, str('size', v.size, 'lg'), v.isSortable ? { key: 'isSortable', text: 'isSortable' } : false, v.useZebraStyles ? { key: 'useZebraStyles', text: 'useZebraStyles' } : false], [
        line('{({ rows, headers, getTableProps, getHeaderProps, getRowProps }) => ('),
        line('  <Table {...getTableProps()}>'),
        line('    <TableHead><TableRow>'),
        line('      {headers.map((h) => <TableHeader {...getHeaderProps({ header: h })} key={h.key}>{h.header}</TableHeader>)}'),
        line('    </TableRow></TableHead>'),
        line('    <TableBody>'),
        line('      {rows.map((r) => <TableRow {...getRowProps({ row: r })} key={r.id}>{r.cells.map((c) => <TableCell key={c.id}>{c.value}</TableCell>)}</TableRow>)}'),
        line('    </TableBody>'),
        line('  </Table>'),
        line(')}'),
      ]),
    }),
  props: propTable<DataTableProps<object, []>>()([
    { name: 'rows', type: '{ id, ...valores }[]', default: 'obrigatório', description: 'Linhas.' },
    { name: 'headers', type: '{ key, header }[]', default: 'obrigatório', description: 'Colunas.' },
    { name: 'isSortable', type: 'boolean', default: 'false', description: 'Ordenar ao clicar no cabeçalho.' },
    { name: 'useZebraStyles', type: 'boolean', default: 'false', description: 'Linhas alternadas.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'lg'", description: 'Altura.' },
    { name: 'filterRows', type: 'função', default: 'por texto', description: 'Como o filtro escolhe.' },
  ]),
}
export default doc
