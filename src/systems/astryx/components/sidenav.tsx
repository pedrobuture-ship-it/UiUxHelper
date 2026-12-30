import { useState } from 'react'
import { Badge } from '@astryxdesign/core/Badge'
import { Icon } from '@astryxdesign/core/Icon'
import { NavIcon } from '@astryxdesign/core/NavIcon'
import { SideNav, SideNavHeading, SideNavItem, SideNavSection, type SideNavProps } from '@astryxdesign/core/SideNav'
import { House, Package, Settings, ShoppingBag, Users } from 'lucide-react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, lucide } from '../kit'

function Demo({ values }: { values: Values }) {
  const [page, setPage] = useState('Início')
  const item = (label: string, icon: typeof House, extra?: React.ReactNode) => (
    <SideNavItem label={label} icon={values.icons ? icon : undefined} isSelected={page === label} onClick={() => setPage(label)} endContent={extra} />
  )
  return (
    <NoNavigation className="ax-box">
      <div style={{ height: 320, display: 'flex' }}>
        <SideNav
          key={`${values.collapsible}-${values.resizable}`}
          collapsible={values.collapsible as boolean}
          resizable={values.resizable as boolean}
          header={values.header ? <SideNavHeading heading="Loja Exemplo" icon={<NavIcon icon={<Icon icon={ShoppingBag} />} />} /> : undefined}
        >
          <SideNavSection title="Vendas">
            {item('Início', House)}
            {item('Pedidos', Package, values.badge ? <Badge label="4" /> : undefined)}
            {item('Clientes', Users)}
          </SideNavSection>
          <SideNavSection title="Conta">
            <SideNavItem label="Ajustes" icon={values.icons ? Settings : undefined}>
              <SideNavItem label="Perfil" isSelected={page === 'Perfil'} onClick={() => setPage('Perfil')} />
              <SideNavItem label="Cobrança" isSelected={page === 'Cobrança'} onClick={() => setPage('Cobrança')} />
            </SideNavItem>
          </SideNavSection>
        </SideNav>
        <div style={{ flex: 1, minWidth: 0, padding: 16 }}>{page}</div>
      </div>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('header', 'Cabeçalho', true),
    bool('icons', 'Ícones', true, { prop: 'icon' }),
    bool('badge', 'Contador num item', true, { prop: 'endContent' }),
    bool('collapsible', 'Recolhível'),
    bool('resizable', 'Largura ajustável'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>SideNav é a <b>navegação lateral</b> de um produto com cinco destinos ou mais, ou com grupos e subitens.</>}
      sections={[
        {
          title: 'Item atual',
          good: { caption: 'isSelected marca a página e é anunciado pelo leitor de tela.', node: <SideNavSection title="Certo"><SideNavItem label="Pedidos" isSelected /><SideNavItem label="Clientes" /></SideNavSection> },
          bad: { caption: 'Sem marca, a pessoa não sabe onde está.', node: <SideNavSection title="Errado"><SideNavItem label="Pedidos" /><SideNavItem label="Clientes" /></SideNavSection> },
        },
      ]}
      tips={['Com TopNav mostrando a marca, não repita o cabeçalho na lateral.', 'Para filtrar conteúdo, use abas ou filtros.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SideNav', 'SideNavItem', 'SideNavSection', ...(v.header ? ['SideNavHeading'] : []), ...(v.badge ? ['Badge'] : [])],
      extraImports: [!!v.icons && lucide('House', 'Package')],
      body: jsx(
        'SideNav',
        [flag('collapsible', v.collapsible), flag('resizable', v.resizable), flag('header', v.header, 'header={<SideNavHeading heading="Loja Exemplo" />}')],
        [
          line('<SideNavSection title="Vendas">'),
          line(v.icons ? '  <SideNavItem label="Início" icon={House} isSelected href="/" />' : '  <SideNavItem label="Início" isSelected href="/" />', 'icons'),
          line(`  <SideNavItem label="Pedidos"${v.icons ? ' icon={Package}' : ''} href="/pedidos"${v.badge ? ' endContent={<Badge label="4" />}' : ''} />`, v.badge ? 'badge' : 'icons'),
          line('</SideNavSection>'),
        ],
      ),
    }),
  props: propTable<SideNavProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'SideNavSection e SideNavItem.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Em geral SideNavHeading; fica fixo.' },
    { name: 'topContent', type: 'ReactNode', default: '—', description: 'Abaixo do cabeçalho, como um botão de criar.' },
    { name: 'footer', type: 'ReactNode', default: '—', description: 'Rodapé.' },
    { name: 'footerIcons', type: 'ReactNode', default: '—', description: 'Barra de ícones no rodapé.' },
    { name: 'collapsible', type: 'boolean | objeto', default: 'false', description: 'Recolhe para só ícones.' },
    { name: 'resizable', type: 'boolean | objeto', default: 'false', description: 'Alça para ajustar a largura.' },
  ]),
}

export default doc
