import { Button, Menu, type HeadMenuProps, type MenuProps } from 'tdesign-react'
import { ChartIcon, HomeIcon, MenuFoldIcon, MenuUnfoldIcon, SettingIcon, UserIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const { HeadMenu, MenuItem, SubMenu, MenuGroup } = Menu

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<string | number>('painel')
  const [collapsed, setCollapsed] = useState(false)
  const icon = (node: React.ReactElement) => (v.icons ? node : undefined)
  const items = [
    <MenuItem key="painel" value="painel" icon={icon(<HomeIcon />)}>Painel</MenuItem>,
    <SubMenu key="relatorios" value="relatorios" title="Relatórios" icon={icon(<ChartIcon />)}>
      <MenuItem value="vendas">Vendas</MenuItem>
      <MenuItem value="acessos">Acessos</MenuItem>
    </SubMenu>,
    <MenuItem key="equipe" value="equipe" icon={icon(<UserIcon />)}>Equipe</MenuItem>,
    <MenuItem key="ajustes" value="ajustes" icon={icon(<SettingIcon />)} disabled={v.disabled as boolean}>Ajustes</MenuItem>,
  ]
  const shared = { value, onChange: setValue, theme: v.theme as MenuProps['theme'], expandType: v.expand as MenuProps['expandType'] }

  if (v.kind === 'head') {
    return (
      <div className="td-full">
        <HeadMenu key={`${v.expand}`} {...shared} logo={<b style={{ padding: '0 12px' }}>Acme</b>}>
          {items.slice(0, 3)}
        </HeadMenu>
      </div>
    )
  }
  return (
    <div style={{ height: 300, display: 'flex', overflow: 'auto', maxWidth: '100%' }}>
      <Menu
        key={`${v.expand}`}
        {...shared}
        collapsed={collapsed}
        expandMutex={v.mutex as boolean}
        width="200px"
        operations={<Button variant="text" shape="square" aria-label={collapsed ? 'Abrir o menu' : 'Recolher o menu'} icon={collapsed ? <MenuUnfoldIcon /> : <MenuFoldIcon />} onClick={() => setCollapsed(!collapsed)} />}
      >
        {v.group ? <MenuGroup title="Trabalho">{items}</MenuGroup> : items}
      </Menu>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Posição', 'side', [['side', 'Lateral (Menu)'], ['head', 'Topo (HeadMenu)']], { prop: false }),
    choice('theme', 'Cores', 'light', [['light', 'Claro'], ['dark', 'Escuro']], { prop: 'theme' }),
    choice('expand', 'Submenu', 'normal', [['normal', 'Abre no lugar', 'Os filhos aparecem abaixo do item.'], ['popup', 'Popup', 'Os filhos aparecem ao lado.']], { prop: 'expandType' }),
    bool('icons', 'Ícones', true, { prop: 'icon' }),
    bool('group', 'Título de grupo (lateral)', false, { prop: 'MenuGroup' }),
    bool('mutex', 'Um submenu aberto por vez', false, { prop: 'expandMutex' }),
    bool('disabled', 'Desativar "Ajustes"', false, { prop: 'disabled' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Menu é a <b>navegação principal</b> do produto: lateral com Menu, no topo com HeadMenu.</>}
      sections={[
        {
          title: 'Muitos itens',
          good: { caption: 'Agrupados em níveis, cabem na tela.', node: <p>Relatórios ▸ Vendas, Acessos</p> },
          bad: { caption: 'Vinte itens soltos, que obrigam a rolar para achar.', node: <p>Vendas, Acessos, Estoque, Metas, Contas…</p> },
        },
      ]}
      tips={['Recolhida, a lateral mostra só os ícones: dê um ícone a cada item de primeiro nível.']}
    />
  ),
  code: (v) => {
    const head = v.kind === 'head'
    const tag = head ? 'HeadMenu' : 'Menu'
    const icon = (name: string) => (v.icons ? ` icon={<${name} />}` : '')
    const items = [
      line(`<MenuItem value="painel"${icon('HomeIcon')}>Painel</MenuItem>`, 'icons'),
      line(`<SubMenu value="relatorios" title="Relatórios"${icon('ChartIcon')}>`, 'icons'),
      line('  <MenuItem value="vendas">Vendas</MenuItem>'),
      line('</SubMenu>'),
      line(`<MenuItem value="ajustes"${v.disabled ? ' disabled' : ''}>Ajustes</MenuItem>`, 'disabled'),
    ]
    return example({
      imports: ['Menu'],
      extraImports: [icons(!!v.icons && 'HomeIcon', !!v.icons && 'ChartIcon')],
      setup: [line(`const { ${head ? 'HeadMenu, ' : ''}MenuItem, SubMenu${v.group && !head ? ', MenuGroup' : ''} } = Menu`, 'kind'), line('')],
      body: jsx(
        tag,
        [
          line('defaultValue="painel"'),
          str('theme', v.theme, 'light'),
          str('expand', v.expand, 'normal', 'expandType'),
          !head && flag('mutex', v.mutex, 'expandMutex'),
        ],
        v.group && !head ? [line('<MenuGroup title="Trabalho">', 'group'), ...items.map((l) => ({ ...l, text: `  ${l.text}` })), line('</MenuGroup>', 'group')] : items,
      ),
    })
  },
  props: propTable<MenuProps & HeadMenuProps>()([
    { name: 'value', type: 'string | number', default: '—', description: 'Item atual (ou defaultValue).' },
    { name: 'expanded', type: 'MenuValue[]', default: '—', description: 'Submenus abertos (ou defaultExpanded).' },
    { name: 'theme', type: "'light' | 'dark'", default: "'light'", description: 'Cores do menu.' },
    { name: 'expandType', type: "'normal' | 'popup'", default: "'normal'", description: 'Como o submenu abre.' },
    { name: 'collapsed', type: 'boolean', default: 'false', description: 'Menu: só ícones.' },
    { name: 'expandMutex', type: 'boolean', default: 'false', description: 'Menu: abre um submenu por vez.' },
    { name: 'width', type: 'string | number | [aberto, fechado]', default: "'232px'", description: 'Menu: largura.' },
    { name: 'logo', type: 'TNode', default: '—', description: 'Espaço da marca do produto.' },
    { name: 'operations', type: 'TNode', default: '—', description: 'Ações no fim do menu.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Trocou de item.' },
    { name: 'onExpand', type: '(values) => void', default: '—', description: 'Abriu ou fechou submenus.' },
  ]),
}

export default doc
