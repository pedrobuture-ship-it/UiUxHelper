import { HomeOutlined } from '@ant-design/icons'
import { Breadcrumb, type BreadcrumbProps } from 'antd'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, icons, lines } from '../kit'

const names = ['Início', 'Clientes', 'Padaria Aurora', 'Contratos', '2026-014']

const items = (v: Values): BreadcrumbProps['items'] =>
  names.slice(0, Number(v.levels)).map((name, i, all) => ({
    title: i === 0 && v.icon ? <><HomeOutlined /> <span>{name}</span></> : name,
    href: i < all.length - 1 ? '#' : undefined,
    menu: v.menu && i === 1 ? { items: [{ key: 'f', label: 'Fornecedores' }, { key: 'p', label: 'Parceiros' }] } : undefined,
  }))

const doc: ComponentDoc = {
  controls: [
    range('levels', 'Níveis', 3, [2, 5, 1], { prop: 'items' }),
    choice('separator', 'Separador', '/', [['/'], ['>'], ['·'], ['—']]),
    bool('icon', 'Ícone no primeiro', false, { prop: 'items' }),
    bool('menu', 'Menu num nível', false, { prop: 'items', hint: 'Mostra os irmãos daquele nível.' }),
  ],
  Preview: ({ values }) => (
    <NoNavigation>
      <Breadcrumb separator={String(values.separator)} items={items(values)} />
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>onde a pessoa está</b> na hierarquia e permite voltar aos níveis de cima. O antd indica o uso a partir de mais de
          duas camadas.
        </>
      }
      sections={[
        {
          title: 'O último item',
          good: {
            caption: 'A página atual não é link.',
            node: (
              <NoNavigation>
                <Breadcrumb items={[{ title: 'Início', href: '#' }, { title: 'Pedidos', href: '#' }, { title: 'Pedido 118' }]} />
              </NoNavigation>
            ),
          },
          bad: {
            caption: 'Link para a própria página não leva a nada.',
            node: (
              <NoNavigation>
                <Breadcrumb items={[{ title: 'Início', href: '#' }, { title: 'Pedidos', href: '#' }, { title: 'Pedido 118', href: '#' }]} />
              </NoNavigation>
            ),
          },
        },
      ]}
      tips={['Reflete a estrutura do site, não o histórico de cliques.', 'Com um roteador, use itemRender para gerar os links.']}
    />
  ),
  code: (v) => {
    const used = names.slice(0, Number(v.levels))
    return example({
      imports: ['Breadcrumb'],
      extraImports: [icons(!!v.icon && 'HomeOutlined')],
      setup: [
        line('const items = [', 'levels'),
        ...used.map((name, i) => {
          if (i === 0 && v.icon) return line(`  { title: <><HomeOutlined /> <span>${name}</span></>, href: '/' },`, 'icon')
          if (i === used.length - 1) return line(`  { title: '${name}' },`)
          if (v.menu && i === 1) return line(`  { title: '${name}', href: '/clientes', menu: { items: [{ key: 'f', label: 'Fornecedores' }] } },`, 'menu')
          return line(`  { title: '${name}', href: '/' },`)
        }),
        ...lines(']', ''),
      ],
      body: jsx('Breadcrumb', [str('separator', v.separator, '/'), { text: 'items={items}' }]),
    })
  },
  props: propTable<BreadcrumbProps>()([
    { name: 'items', type: '{ title, href, path, menu, onClick }[]', default: '—', description: 'Os níveis, do topo ao atual.' },
    { name: 'separator', type: 'ReactNode', default: "'/'", description: 'O que vai entre os níveis.' },
    { name: 'itemRender', type: '(item, params, items, paths) => ReactNode', default: '—', description: 'Desenho próprio, para roteadores.' },
    { name: 'params', type: 'object', default: '—', description: 'Parâmetros da rota.' },
    { name: 'dropdownIcon', type: 'ReactNode', default: '<DownOutlined />', description: 'Ícone dos níveis com menu.' },
  ]),
}

export default doc
