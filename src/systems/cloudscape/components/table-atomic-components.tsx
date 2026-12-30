import TableBody from '@cloudscape-design/components/table-body'
import TableBodyCell from '@cloudscape-design/components/table-body-cell'
import TableHead from '@cloudscape-design/components/table-head'
import TableHeaderCell from '@cloudscape-design/components/table-header-cell'
import TableRoot, { type TableRootProps } from '@cloudscape-design/components/table-root'
import TableRow from '@cloudscape-design/components/table-row'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { instances } from '../data'
import { example, on } from '../kit'

const rows = instances.slice(0, 3)

const layout = (grid: unknown): TableRootProps.ColumnLayout | undefined => (grid ? { type: 'grid', columns: [{ size: { flex: 2 } }, { size: { flex: 1 } }, { size: 90 }] } : undefined)

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-wide">
      <TableRoot ariaLabel="Instâncias" columnLayout={layout(values.grid)}>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Nome</TableHeaderCell>
            <TableHeaderCell>Estado</TableHeaderCell>
            <TableHeaderCell ariaSort={values.sorted ? 'ascending' : undefined}>{values.sorted ? 'CPU ▲' : 'CPU'}</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={r.id} selected={values.selected === true && i === 0} shaded={values.shaded === true && i % 2 === 1}>
              <TableBodyCell isRowHeader>{r.name}</TableBodyCell>
              <TableBodyCell>{r.state}</TableBodyCell>
              <TableBodyCell>{r.cpu}%</TableBodyCell>
            </TableRow>
          ))}
          {values.total ? (
            <TableRow>
              <TableBodyCell colSpan={3}>3 de 6 instâncias</TableBodyCell>
            </TableRow>
          ) : null}
        </TableBody>
      </TableRoot>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('grid', 'Colunas em grade', false, { prop: 'columnLayout', hint: 'Proporções definidas em vez de medidas pelo conteúdo.' }),
    bool('selected', 'Primeira linha selecionada', false, { prop: 'selected' }),
    bool('shaded', 'Linhas alternadas', false, { prop: 'shaded' }),
    bool('sorted', 'Coluna ordenada', false, { prop: 'ariaSort' }),
    bool('total', 'Linha de resumo', false, { prop: 'colSpan' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          As peças soltas da tabela (<b>TableRoot, TableHead, TableBody, TableRow, TableHeaderCell, TableBodyCell</b>) para
          montar uma estrutura que o componente Table não cobre. Ordenação, seleção e paginação ficam por sua conta.
        </>
      }
      sections={[
        {
          title: 'Cabeçalho',
          good: { caption: 'Cada coluna tem título e cada linha um nome.', node: <Demo values={{}} /> },
          bad: {
            caption: 'Sem cabeçalho, os números não dizem o que são.',
            node: (
              <div className="cs-wide">
                <TableRoot ariaLabel="Sem cabeçalho">
                  <TableBody>
                    {rows.map((r) => (
                      <TableRow key={r.id}>
                        <TableBodyCell>{r.name}</TableBodyCell>
                        <TableBodyCell>{r.cpu}</TableBodyCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </TableRoot>
              </div>
            ),
          },
        },
      ]}
      tips={['Se a tabela for comum, use o componente Table: ele já traz a acessibilidade e os estados.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TableRoot', 'TableHead', 'TableBody', 'TableRow', 'TableHeaderCell', 'TableBodyCell'],
      body: [
        '<TableRoot',
        '  ariaLabel="Instâncias"',
        on('grid', v.grid, "  columnLayout={{ type: 'grid', columns: [{ size: { flex: 2 } }, { size: 90 }] }}"),
        '>',
        '  <TableHead>',
        '    <TableRow>',
        '      <TableHeaderCell>Nome</TableHeaderCell>',
        v.sorted ? line('      <TableHeaderCell ariaSort="ascending">CPU ▲</TableHeaderCell>', 'sorted') : '      <TableHeaderCell>CPU</TableHeaderCell>',
        '    </TableRow>',
        '  </TableHead>',
        '  <TableBody>',
        v.selected ? line('    <TableRow selected>', 'selected') : '    <TableRow>',
        '      <TableBodyCell isRowHeader>web-01</TableBodyCell>',
        '      <TableBodyCell>42%</TableBodyCell>',
        '    </TableRow>',
        v.shaded ? line('    <TableRow shaded>', 'shaded') : '    <TableRow>',
        '      <TableBodyCell isRowHeader>web-02</TableBodyCell>',
        '      <TableBodyCell>37%</TableBodyCell>',
        '    </TableRow>',
        on('total', v.total, '    <TableRow>'),
        on('total', v.total, '      <TableBodyCell colSpan={2}>2 instâncias</TableBodyCell>'),
        on('total', v.total, '    </TableRow>'),
        '  </TableBody>',
        '</TableRoot>',
      ],
    }),
  props: propTable<TableRootProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'TableHead e TableBody.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome da tabela.' },
    { name: 'columnLayout', type: "{ type: 'auto' } | { type: 'grid'; columns }", default: "{ type: 'auto' }", description: 'Como medir as colunas.' },
    { name: 'stickyHeader', type: 'ReactNode', default: '—', description: 'Cabeçalho que fica à vista.' },
    { name: 'ariaRowcount', type: 'number', default: '—', description: 'Total de linhas, quando só parte está na tela.' },
  ]),
}

export default doc
