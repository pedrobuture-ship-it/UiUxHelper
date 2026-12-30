import { Header, HeaderGlobalAction, HeaderGlobalBar, HeaderMenu, HeaderMenuItem, HeaderName, HeaderNavigation, HeaderPanel, Switcher, SwitcherDivider, SwitcherItem, type HeaderProps } from '@carbon/react'
import { Notification, Search, Switcher as SwitcherIcon } from '@carbon/icons-react'
import { useState } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const here = '#/carbon/uiheader'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="shell-box" style={{ height: 230 }}>
      <Header aria-label="Portal">
        <HeaderName href={here} prefix={String(values.prefix)}>{String(values.name)}</HeaderName>
        {values.nav ? (
          <HeaderNavigation aria-label="Principal">
            <HeaderMenuItem href={here} isActive>Pedidos</HeaderMenuItem>
            <HeaderMenu aria-label="Cadastros" menuLinkName="Cadastros">
              <HeaderMenuItem href={here}>Clientes</HeaderMenuItem>
              <HeaderMenuItem href={here}>Produtos</HeaderMenuItem>
            </HeaderMenu>
          </HeaderNavigation>
        ) : null}
        <HeaderGlobalBar>
          <HeaderGlobalAction aria-label="Buscar"><Search size={20} /></HeaderGlobalAction>
          <HeaderGlobalAction aria-label="Avisos"><Notification size={20} /></HeaderGlobalAction>
          <HeaderGlobalAction aria-label="Trocar de app" isActive={open} aria-expanded={open} onClick={() => setOpen((o) => !o)} tooltipAlignment="end"><SwitcherIcon size={20} /></HeaderGlobalAction>
        </HeaderGlobalBar>
        <HeaderPanel expanded={open} aria-label="Aplicativos" onHeaderPanelFocus={() => setOpen(false)}>
          <Switcher aria-label="Aplicativos" expanded={open}>
            <SwitcherItem aria-label="Vendas" href={here} isSelected>Vendas</SwitcherItem>
            <SwitcherDivider />
            <SwitcherItem aria-label="Estoque" href={here}>Estoque</SwitcherItem>
          </Switcher>
        </HeaderPanel>
      </Header>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [txt('prefix', 'Empresa', 'UiUxHelper'), txt('name', 'Produto', 'Portal', { prop: 'children' }), bool('nav', 'Navegação', true, { prop: false })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="O cabeçalho do UI Shell: nome do produto, navegação, ações globais e o painel da direita, onde fica a troca de aplicativos. Clique no último ícone." tips={['Só uma ação global aberta por vez.', 'Em telas estreitas a navegação vai para o menu lateral.']} />,
  code: (v) =>
    example({
      imports: ['Header', 'HeaderName', ...(v.nav ? ['HeaderNavigation', 'HeaderMenuItem'] : [])],
      body: jsx('Header', [{ text: 'aria-label="Portal"' }], [line(`<HeaderName href="/" prefix="${String(v.prefix).replace(/["<>{}]/g, '')}">${String(v.name).replace(/[<>{}]/g, '')}</HeaderName>`, 'name'), ...(v.nav ? [line('<HeaderNavigation aria-label="Principal">', 'nav'), line('  <HeaderMenuItem href="/pedidos">Pedidos</HeaderMenuItem>', 'nav'), line('</HeaderNavigation>', 'nav')] : [])]),
    }),
  props: propTable<HeaderProps>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do cabeçalho.' },
    { name: 'children', type: 'HeaderName, HeaderNavigation, HeaderGlobalBar…', default: '—', description: 'Partes.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
  ]),
}
export default doc
