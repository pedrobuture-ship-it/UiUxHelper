import { Listy, type ListyProps } from 'antd'
import { flag, jsx, line, num, propTable } from '../../code'
import { bool, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

interface Order {
  id: number
  city: string
  text: string
}

const cities = ['Curitiba', 'Londrina', 'Maringá']
const orders = (count: number): Order[] =>
  Array.from({ length: count }, (_, i) => ({ id: i, city: cities[Math.floor((i * cities.length) / count)], text: `Pedido ${1000 + i}` }))

const doc: ComponentDoc = {
  controls: [
    range('count', 'Itens', 30, [3, 2000, 1], { prop: 'items' }),
    range('height', 'Altura (px)', 220, [120, 320, 20]),
    bool('group', 'Agrupar por cidade'),
    bool('sticky', 'Título do grupo fixo', true),
    bool('virtual', 'Virtual', false, { hint: 'Desenha só o que aparece: use em listas longas.' }),
    bool('rowHoverable', 'Destacar ao passar o mouse', true),
  ],
  Preview: ({ values: v }) => (
    <Listy<Order>
      key={`${v.virtual}`}
      className="an-wide"
      items={orders(Number(v.count))}
      height={Number(v.height)}
      rowKey="id"
      virtual={v.virtual as boolean}
      sticky={v.sticky as boolean}
      rowHoverable={v.rowHoverable as boolean}
      group={v.group ? { key: (o) => o.city, title: (city, items) => `${city} (${items.length})` } : undefined}
      itemRender={(o) => `${o.text} · ${o.city}`}
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Lista de <b>muitos itens</b> com grupos, títulos que ficam presos ao rolar e desenho virtual. Chegou na versão 6.6 e
          substitui o antigo <code>List</code>, que está obsoleto.
        </>
      }
      sections={[
        {
          title: 'Listas longas',
          good: { caption: 'Milhares de linhas com virtual e altura definida.', node: <p>Só o que está à vista é montado</p> },
          bad: { caption: 'Sem virtual, mil linhas pesam na tela.', node: <p>Todas montadas de uma vez</p> },
        },
      ]}
      tips={['virtual exige height.', 'Para colunas e ordenação, o componente é o Table.', 'O ref tem scrollTo para saltar a um item ou grupo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Listy'],
      setup: [
        line(`const items = Array.from({ length: ${v.count} }, (_, id) => ({ id, city: id % 2 ? 'Londrina' : 'Curitiba' }))`, 'count'),
        ...lines(''),
      ],
      body: jsx('Listy', [
        line('items={items}'),
        line('rowKey="id"'),
        num('height', v.height),
        flag('virtual', v.virtual),
        flag('sticky', v.sticky),
        !v.rowHoverable && { key: 'rowHoverable', text: 'rowHoverable={false}' },
        !!v.group && { key: 'group', text: 'group={{ key: (item) => item.city, title: (city) => city }}' },
        line('itemRender={(item) => `Pedido ${1000 + item.id}`}'),
      ]),
    }),
  props: propTable<ListyProps>()([
    { name: 'items', type: 'T[]', default: '[]', description: 'Os dados.' },
    { name: 'itemRender', type: '(item, índice) => ReactNode', default: '—', description: 'Cada linha.' },
    { name: 'rowKey', type: 'campo | função', default: '—', description: 'Chave única.' },
    { name: 'height', type: 'number', default: '—', description: 'Altura com rolagem.' },
    { name: 'virtual', type: 'boolean', default: 'false', description: 'Rolagem virtual.' },
    { name: 'group', type: '{ key, title }', default: '—', description: 'Agrupamento.' },
    { name: 'sticky', type: 'boolean', default: 'false', description: 'Fixa o título do grupo.' },
    { name: 'rowHoverable', type: 'boolean', default: 'true', description: 'Realce da linha.' },
    { name: 'onScroll', type: '(e) => void', default: '—', description: 'Rolagem.' },
  ]),
}

export default doc
