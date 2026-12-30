import { Label } from '@primer/react'
import { DataTable, Table } from '@primer/react/experimental'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const repos = [
  { id: 1, name: 'api', visibility: 'Privado', stars: 12 },
  { id: 2, name: 'site', visibility: 'Público', stars: 148 },
  { id: 3, name: 'docs', visibility: 'Público', stars: 37 },
]

type Props = ComponentProps<typeof Table>

const doc: ComponentDoc = {
  controls: [
    choice('padding', 'Densidade', 'normal', [['condensed', 'Compacta'], ['normal', 'Normal'], ['spacious', 'Ampla']], { prop: 'cellPadding' }),
    bool('sort', 'Ordenar pelas colunas', true, { prop: 'sortBy' }),
    bool('selection', 'Selecionar linhas', false, { prop: 'rowSelection' }),
    bool('subtitle', 'Título e subtítulo', true, { prop: false }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(520px, 100%)', textAlign: 'left' }}>
      <Table.Container>
        {values.subtitle ? (
          <>
            <Table.Title as="h2" id="repos-titulo">Repositórios</Table.Title>
            <Table.Subtitle as="p" id="repos-sub">Os que você acompanha.</Table.Subtitle>
          </>
        ) : null}
        <DataTable
          key={`${values.sort}`}
          aria-labelledby={values.subtitle ? 'repos-titulo' : undefined}
          aria-describedby={values.subtitle ? 'repos-sub' : undefined}
          cellPadding={values.padding as Props['cellPadding']}
          rowSelection={values.selection as boolean}
          data={repos}
          columns={[
            { header: 'Nome', field: 'name', rowHeader: true, sortBy: values.sort ? 'alphanumeric' : undefined },
            { header: 'Visibilidade', field: 'visibility', renderCell: (row) => <Label>{row.visibility}</Label> },
            { header: 'Estrelas', field: 'stars', align: 'end', sortBy: values.sort ? 'basic' : undefined },
          ]}
        />
      </Table.Container>
    </div>
  ),
  Usage: () => <Usage intro="Tabela de dados com ordenação, seleção, paginação e estado de carregamento." tips={['Experimental: importe de @primer/react/experimental.', 'Marque a coluna que identifica a linha com rowHeader.', 'Alinhe números à direita.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['DataTable', 'Table'],
      setup: [line("const linhas = [{ id: 1, name: 'api', stars: 12 }]")],
      body: jsx('Table.Container', [], [
        ...(v.subtitle ? [line('<Table.Title as="h2" id="repos">Repositórios</Table.Title>', 'subtitle')] : []),
        ...jsx('DataTable', [str('padding', v.padding, 'normal', 'cellPadding'), flag('selection', v.selection, 'rowSelection'), { text: 'data={linhas}' }, { key: 'sort', text: `columns={[{ header: 'Nome', field: 'name', rowHeader: true${v.sort ? ", sortBy: 'alphanumeric'" : ''} }]}` }]),
      ]),
    }),
  props: propTable<ComponentProps<typeof DataTable>>()([
    { name: 'data', type: '{ id }[]', default: 'obrigatório', description: 'Linhas.' },
    { name: 'columns', type: '{ header, field, renderCell, sortBy, align }[]', default: 'obrigatório', description: 'Colunas.' },
    { name: 'cellPadding', type: "'condensed' | 'normal' | 'spacious'", default: "'normal'", description: 'Densidade.' },
    { name: 'rowSelection', type: 'boolean', default: 'false', description: 'Caixas de seleção.' },
    { name: 'onSelectionChange', type: '({ selectedRows }) => void', default: '—', description: 'Ao marcar.' },
    { name: 'getRowId', type: '(linha) => id', default: 'linha.id', description: 'Identidade da linha.' },
  ]),
}
export default doc
