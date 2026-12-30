import { Table, Tag, type TableColumnsType, type TableProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, sizeDoc } from '../kit'

interface Order {
  key: string
  client: string
  city: string
  total: number
  paid: boolean
}

const data: Order[] = [
  ['Padaria Aurora', 'Curitiba', 1280, true],
  ['Mercado do Vale', 'Londrina', 845.5, false],
  ['Oficina Pinheiro', 'Maringá', 2310, true],
  ['Floricultura Ipê', 'Curitiba', 190, false],
  ['Gráfica Horizonte', 'Londrina', 670, true],
  ['Açougue Central', 'Maringá', 1125, true],
  ['Livraria Ponte', 'Curitiba', 415, false],
].map(([client, city, total, paid]) => ({ key: client as string, client: client as string, city: city as string, total: total as number, paid: paid as boolean }))

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function Demo({ values: v }: { values: Values }) {
  const columns: TableColumnsType<Order> = [
    { title: 'Cliente', dataIndex: 'client', ellipsis: true },
    {
      title: 'Cidade',
      dataIndex: 'city',
      filters: v.filter ? ['Curitiba', 'Londrina', 'Maringá'].map((c) => ({ text: c, value: c })) : undefined,
      onFilter: (value, order) => order.city === value,
    },
    { title: 'Total', dataIndex: 'total', align: 'end', sorter: v.sort ? (a, b) => a.total - b.total : undefined, render: (total: number) => money.format(total) },
    { title: 'Situação', dataIndex: 'paid', render: (paid: boolean) => <Tag color={paid ? 'success' : 'warning'}>{paid ? 'Pago' : 'Em aberto'}</Tag> },
  ]
  return (
    <Table<Order>
      key={`${v.selection}-${v.pagination}-${v.sort}-${v.filter}`}
      style={{ width: '100%' }}
      columns={columns}
      dataSource={v.empty ? [] : data}
      size={v.size as TableProps['size']}
      bordered={v.bordered as boolean}
      loading={v.loading as boolean}
      rowSelection={v.selection ? { type: v.selection as 'checkbox' | 'radio' } : undefined}
      pagination={v.pagination ? { pageSize: 4 } : false}
      scroll={v.scroll ? { y: 160 } : { x: 'max-content' }}
      expandable={v.expand ? { expandedRowRender: (o) => `Entrega em ${o.city}.` } : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Densidade', 'large', [['small', 'Compacta'], ['medium', 'Média'], ['large', 'Folgada']]),
    bool('bordered', 'Todas as bordas'),
    bool('sort', 'Ordenar por total', true, { prop: 'columns.sorter' }),
    bool('filter', 'Filtrar por cidade', false, { prop: 'columns.filters' }),
    choice('selection', 'Seleção', '', [['', 'Nenhuma'], ['checkbox', 'Várias'], ['radio', 'Uma']], { prop: 'rowSelection' }),
    bool('expand', 'Linhas expansíveis', false, { prop: 'expandable' }),
    bool('pagination', 'Paginação', true),
    bool('scroll', 'Cabeçalho fixo', false, { prop: 'scroll' }),
    bool('loading', 'Carregando'),
    bool('empty', 'Sem dados', false, { prop: 'dataSource' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Dados estruturados em linhas e colunas, com ordenação, busca, paginação e filtros.</>}
      sections={[
        {
          title: 'Alinhamento',
          good: { caption: 'Números à direita: as casas se comparam.', node: <Table size="small" pagination={false} columns={[{ title: 'Valor', dataIndex: 'v', align: 'end' }]} dataSource={[{ key: 1, v: '1.280,00' }, { key: 2, v: '190,00' }]} /> },
          bad: { caption: 'Centralizados, os valores dançam.', node: <Table size="small" pagination={false} columns={[{ title: 'Valor', dataIndex: 'v', align: 'center' }]} dataSource={[{ key: 1, v: '1.280,00' }, { key: 2, v: '190,00' }]} /> },
        },
      ]}
      tips={['Toda linha precisa de chave: key nos dados ou rowKey.', 'Muitas linhas: paginação no servidor ou virtual com scroll definido.', 'Para uma lista simples, sem colunas, Listy.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Table'],
      setup: [
        ...lines('const data = [', "  { key: '1', client: 'Padaria Aurora', city: 'Curitiba', total: 1280 },", "  { key: '2', client: 'Mercado do Vale', city: 'Londrina', total: 845.5 },", ']', 'const columns = [', "  { title: 'Cliente', dataIndex: 'client' },"),
        v.filter
          ? line("  { title: 'Cidade', dataIndex: 'city', filters: [{ text: 'Curitiba', value: 'Curitiba' }], onFilter: (valor: unknown, linha: (typeof data)[number]) => linha.city === valor },", 'filter')
          : line("  { title: 'Cidade', dataIndex: 'city' },"),
        v.sort
          ? line("  { title: 'Total', dataIndex: 'total', align: 'end' as const, sorter: (a: (typeof data)[number], b: (typeof data)[number]) => a.total - b.total },", 'sort')
          : line("  { title: 'Total', dataIndex: 'total', align: 'end' as const },"),
        ...lines(']', ''),
      ],
      body: jsx('Table', [
        line('columns={columns}'),
        v.empty ? { key: 'empty', text: 'dataSource={[]}' } : line('dataSource={data}'),
        str('size', v.size, 'large'),
        flag('bordered', v.bordered),
        flag('loading', v.loading),
        !!v.selection && { key: 'selection', text: `rowSelection={{ type: '${v.selection}' }}` },
        !!v.expand && { key: 'expand', text: 'expandable={{ expandedRowRender: (linha) => `Entrega em ${linha.city}.` }}' },
        v.pagination ? line('pagination={{ pageSize: 10 }}', 'pagination') : { key: 'pagination', text: 'pagination={false}' },
        !!v.scroll && { key: 'scroll', text: 'scroll={{ y: 240 }}' },
      ]),
    }),
  props: propTable<TableProps>()([
    { name: 'columns', type: '{ title, dataIndex, render, sorter, filters, align, width, fixed, ellipsis }[]', default: '—', description: 'As colunas.' },
    { name: 'dataSource', type: 'object[]', default: '—', description: 'As linhas.' },
    { name: 'rowKey', type: 'string | função', default: "'key'", description: 'Chave da linha.' },
    { ...sizeDoc, default: "'large'" },
    { name: 'bordered', type: 'boolean', default: 'false', description: 'Todas as bordas.' },
    { name: 'loading', type: 'boolean | SpinProps', default: 'false', description: 'Carregando.' },
    { name: 'pagination', type: 'objeto | false', default: '—', description: 'Páginas; placement posiciona.' },
    { name: 'rowSelection', type: 'objeto', default: '—', description: 'Seleção de linhas.' },
    { name: 'expandable', type: 'objeto', default: '—', description: 'Conteúdo expansível.' },
    { name: 'scroll', type: '{ x, y }', default: '—', description: 'Rolagem; y fixa o cabeçalho.' },
    { name: 'sticky', type: 'boolean | objeto', default: '—', description: 'Cabeçalho preso à página.' },
    { name: 'virtual', type: 'boolean', default: '—', description: 'Rolagem virtual.' },
    { name: 'onChange', type: '(paginação, filtros, ordem) => void', default: '—', description: 'Algo mudou.' },
  ]),
}

export default doc
