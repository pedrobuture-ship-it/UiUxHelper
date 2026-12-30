import { BrTable, BrTag, type BrTableProps } from '@govbr-ds/react-components'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

interface Request {
  id: string
  service: string
  status: string
}

const data: Request[] = [
  { id: '0001', service: 'Segunda via', status: 'Aprovado' },
  { id: '0002', service: 'Atualização cadastral', status: 'Em análise' },
  { id: '0003', service: 'Agendamento', status: 'Recusado' },
]
const colors = { Aprovado: 'success', 'Em análise': 'warning', Recusado: 'danger' } as const

const columns: BrTableProps<Request>['columns'] = [
  { key: 'id', title: 'Protocolo' },
  { key: 'service', title: 'Serviço' },
  { key: 'status', title: 'Situação', render: (value) => <BrTag value={String(value)} color={colors[value as keyof typeof colors]} /> },
]

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Meus pedidos'),
    choice('density', 'Densidade', 'medium', [
      ['small', 'Compacta'],
      ['medium', 'Média'],
      ['large', 'Espaçada'],
    ]),
    bool('selectable', 'Selecionar linhas'),
    bool('expandable', 'Linhas que abrem'),
    bool('searchable', 'Busca'),
    bool('isLoading', 'Carregando'),
    bool('empty', 'Sem resultados', false, { prop: 'data' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', textAlign: 'left', overflowX: 'auto' }}>
      <BrTable<Request>
        title={String(values.title) || undefined}
        data={values.empty ? [] : data}
        columns={columns}
        density={values.density as BrTableProps['density']}
        selectable={values.selectable as boolean}
        expandable={values.expandable as boolean}
        searchable={values.searchable as boolean}
        renderExpandedContent={(row: Request) => <p>Detalhes do pedido {row.id}.</p>}
        isLoading={values.isLoading as boolean}
        emptyContent="Nenhum pedido encontrado."
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Tabela compara <b>muitos itens com os mesmos campos</b>.
        </>
      }
      sections={[
        {
          title: 'Colunas',
          good: { caption: 'Só o necessário para decidir.', node: <BrTable<Request> data={data.slice(0, 2)} columns={columns.slice(0, 2)} /> },
          bad: { caption: 'Um único campo não pede tabela: use lista.', node: <BrTable<Request> data={data.slice(0, 2)} columns={columns.slice(1, 2)} /> },
        },
      ]}
      tips={['Alinhe números à direita.', 'Pagine listas longas (paginationProps).', 'Em telas estreitas a tabela rola de lado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrTable', 'type BrTableColumn'],
      setup: [
        line("const data = [{ id: '0001', service: 'Segunda via' }]"),
        line("const columns: BrTableColumn<(typeof data)[number]>[] = [{ key: 'id', title: 'Protocolo' }, { key: 'service', title: 'Serviço' }]"),
        line(''),
      ],
      body: jsx('BrTable', [
        !!v.title && str('title', v.title),
        { text: v.empty ? 'data={[]}' : 'data={data}', key: 'empty' },
        { text: 'columns={columns}' },
        str('density', v.density, 'medium'),
        flag('selectable', v.selectable),
        flag('expandable', v.expandable),
        flag('searchable', v.searchable),
        flag('isLoading', v.isLoading),
      ]),
    }),
  props: propTable<BrTableProps<Request>>()([
    { name: 'data', type: 'T[]', default: '—', description: 'As linhas.' },
    { name: 'columns', type: '{ key, title, render?, align?, width?, sortable? }[]', default: '—', description: 'As colunas.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'Título da tabela.' },
    { name: 'density', type: "'small' | 'medium' | 'large'", default: '—', description: 'Altura das linhas.' },
    { name: 'selectable', type: 'boolean', default: 'false', description: 'Caixas de seleção.' },
    { name: 'expandable', type: 'boolean', default: 'false', description: 'Linhas com detalhe.' },
    { name: 'searchable', type: 'boolean', default: 'false', description: 'Busca.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Estado de carregamento.' },
    { name: 'emptyContent', type: 'ReactNode', default: '—', description: 'O que mostrar sem dados.' },
  ]),
}

export default doc
