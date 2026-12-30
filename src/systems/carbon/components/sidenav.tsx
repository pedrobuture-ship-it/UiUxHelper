import { SideNav, SideNavItems, SideNavLink, SideNavMenu, SideNavMenuItem, type SideNavProps } from '@carbon/react'
import { Box, Chat, Dashboard } from '@carbon/icons-react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const here = '#/carbon/sidenav'

const doc: ComponentDoc = {
  controls: [bool('isRail', 'Trilho', false, { hint: 'Só ícones; abre ao passar o mouse.' }), bool('icons', 'Ícones', true, { prop: 'renderIcon' })],
  Preview: ({ values }) => (
    <div className="shell-box" style={{ height: 260, maxWidth: 420 }}>
      <SideNav key={`${values.isRail}`} aria-label="Lateral" isRail={values.isRail as boolean} isFixedNav={!values.isRail} expanded={values.isRail ? undefined : true} isChildOfHeader={false}>
        <SideNavItems>
          <SideNavLink renderIcon={values.icons ? Dashboard : undefined} href={here} isActive>Painel</SideNavLink>
          <SideNavMenu renderIcon={values.icons ? Box : undefined} title="Estoque" defaultExpanded>
            <SideNavMenuItem href={here}>Produtos</SideNavMenuItem>
            <SideNavMenuItem href={here}>Entradas</SideNavMenuItem>
          </SideNavMenu>
          <SideNavLink renderIcon={values.icons ? Chat : undefined} href={here}>Mensagens</SideNavLink>
        </SideNavItems>
      </SideNav>
    </div>
  ),
  Usage: () => <Usage intro="O painel esquerdo do UI Shell: navegação do produto, com até dois níveis." tips={['No modo trilho, todo item precisa de ícone.', 'Muitos níveis pedem TreeView ou outra organização.']} />,
  code: (v) => example({ imports: ['SideNav', 'SideNavItems', 'SideNavLink'], extraImports: [v.icons ? { key: 'icons', text: "import { Dashboard } from '@carbon/icons-react'" } : false], body: jsx('SideNav', [{ text: 'aria-label="Lateral"' }, flag('isRail', v.isRail), { text: 'isChildOfHeader={false}' }], [line('<SideNavItems>'), line(`  <SideNavLink href="/"${v.icons ? ' renderIcon={Dashboard}' : ''}>Painel</SideNavLink>`, 'icons'), line('</SideNavItems>')]) }),
  props: propTable<SideNavProps>()([
    { name: 'isRail', type: 'boolean', default: 'false', description: 'Recolhido, só ícones.' },
    { name: 'expanded', type: 'boolean', default: '—', description: 'Aberto (controlado).' },
    { name: 'isFixedNav', type: 'boolean', default: 'false', description: 'Sempre aberto.' },
    { name: 'isChildOfHeader', type: 'boolean', default: 'true', description: 'Fica abaixo do cabeçalho.' },
    { name: 'onToggle', type: 'função', default: '—', description: 'Ao abrir e fechar.' },
  ]),
}
export default doc
