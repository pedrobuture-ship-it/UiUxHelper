import { AppstoreOutlined, BarChartOutlined, SettingOutlined, TeamOutlined } from '@ant-design/icons'
import { Menu, type MenuProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const items = (v: Values): MenuProps['items'] => [
  { key: 'painel', label: 'Painel', icon: <AppstoreOutlined /> },
  { key: 'clientes', label: 'Clientes', icon: <TeamOutlined /> },
  {
    key: 'relatorios',
    label: 'Relatórios',
    icon: <BarChartOutlined />,
    children: [
      { key: 'vendas', label: 'Vendas' },
      { key: 'estoque', label: 'Estoque' },
    ],
  },
  { key: 'ajustes', label: 'Ajustes', icon: <SettingOutlined />, disabled: v.disabled as boolean },
]

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Modo', 'inline', [
      ['inline', 'Lateral', 'Submenus abrem no próprio lugar.'],
      ['vertical', 'Vertical', 'Submenus abrem ao lado.'],
      ['horizontal', 'Topo', 'Barra no alto da página.'],
    ]),
    choice('theme', 'Tema do menu', 'light', [
      ['light', 'Claro'],
      ['dark', 'Escuro'],
    ]),
    bool('collapsed', 'Recolhido', false, { prop: 'inlineCollapsed', hint: 'Só no modo lateral: ficam os ícones.' }),
    bool('multiple', 'Seleção múltipla'),
    bool('disabled', 'Item desativado', false, { prop: 'items' }),
  ],
  Preview: ({ values: v }) => (
    <div style={{ width: v.mode === 'horizontal' ? '100%' : v.collapsed && v.mode === 'inline' ? 'auto' : 220, maxWidth: 520 }}>
      <Menu
        key={`${v.mode}`}
        mode={v.mode as MenuProps['mode']}
        theme={v.theme as MenuProps['theme']}
        inlineCollapsed={v.mode === 'inline' ? (v.collapsed as boolean) : undefined}
        multiple={v.multiple as boolean}
        defaultSelectedKeys={['painel']}
        items={items(v)}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Menu de navegação, no <b>topo</b> ou na <b>lateral</b>. O do topo mostra as grandes áreas; o lateral comporta vários níveis.
        </>
      }
      sections={[
        {
          title: 'Rótulos',
          good: { caption: 'Nomes curtos, no mesmo padrão.', node: <p>Painel · Clientes · Relatórios</p> },
          bad: { caption: 'Frases longas quebram o menu e atrasam a leitura.', node: <p>Clique para ver todos os seus clientes</p> },
        },
      ]}
      tips={[
        'No modo recolhido, dê ícone a todos os itens do primeiro nível.',
        'Menu é uma lista (ul): conteúdo próprio precisa entrar como item.',
        'Para trocar de conteúdo na mesma página, use Tabs.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Menu'],
      extraImports: [icons('AppstoreOutlined', 'BarChartOutlined', 'SettingOutlined', 'TeamOutlined')],
      setup: [
        ...lines(
          'const items = [',
          "  { key: 'painel', label: 'Painel', icon: <AppstoreOutlined /> },",
          "  { key: 'clientes', label: 'Clientes', icon: <TeamOutlined /> },",
          "  { key: 'relatorios', label: 'Relatórios', icon: <BarChartOutlined />, children: [{ key: 'vendas', label: 'Vendas' }] },",
        ),
        line(`  { key: 'ajustes', label: 'Ajustes', icon: <SettingOutlined />${v.disabled ? ', disabled: true' : ''} },`, 'disabled'),
        ...lines(']', ''),
      ],
      body: jsx('Menu', [
        str('mode', v.mode, 'vertical'),
        str('theme', v.theme, 'light'),
        v.mode === 'inline' && flag('collapsed', v.collapsed, 'inlineCollapsed'),
        flag('multiple', v.multiple),
        line("defaultSelectedKeys={['painel']}"),
        line('items={items}'),
      ]),
    }),
  props: propTable<MenuProps>()([
    { name: 'items', type: 'ItemType[]', default: '—', description: 'Itens, submenus, grupos e divisores.' },
    { name: 'mode', type: "'vertical' | 'horizontal' | 'inline'", default: "'vertical'", description: 'Formato.' },
    { name: 'theme', type: "'light' | 'dark'", default: "'light'", description: 'Cores do menu.' },
    { name: 'inlineCollapsed', type: 'boolean', default: '—', description: 'Recolhe o menu lateral.' },
    { name: 'selectedKeys', type: 'string[]', default: '—', description: 'Seleção controlada.' },
    { name: 'defaultSelectedKeys', type: 'string[]', default: '—', description: 'Seleção inicial.' },
    { name: 'openKeys', type: 'string[]', default: '—', description: 'Submenus abertos.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Vários itens selecionados.' },
    { name: 'selectable', type: 'boolean', default: 'true', description: 'Permite selecionar.' },
    { name: 'onClick', type: '({ key, keyPath }) => void', default: '—', description: 'Clique num item.' },
  ]),
}

export default doc
