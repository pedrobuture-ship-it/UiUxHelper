import AppLayoutToolbar, { type AppLayoutToolbarProps } from '@cloudscape-design/components/app-layout-toolbar'
import Drawer from '@cloudscape-design/components/drawer'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'
import { breadcrumbs, content, help, navigation, Screen, Wireframe } from '../shell'

const drawer = {
  id: 'registros',
  content: <Drawer header={<h2>Registros</h2>}>Nenhum erro nas últimas 24 horas.</Drawer>,
  trigger: { iconName: 'script' as const },
  ariaLabels: { drawerName: 'Registros', triggerButton: 'Abrir registros', closeButton: 'Fechar registros' },
}

function Demo({ values }: { values: Values }) {
  const [navigationOpen, setNavigationOpen] = useState(!!values.navigation)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [activeDrawerId, setActiveDrawerId] = useState<string | null>(null)
  return (
    <Screen>
      <AppLayoutToolbar
        navigation={navigation}
        navigationOpen={navigationOpen}
        onNavigationChange={({ detail }) => setNavigationOpen(detail.open)}
        navigationWidth={220}
        tools={help}
        toolsHide={!values.tools}
        toolsOpen={toolsOpen}
        onToolsChange={({ detail }) => setToolsOpen(detail.open)}
        toolsWidth={220}
        drawers={values.drawers ? [drawer] : undefined}
        activeDrawerId={activeDrawerId}
        onDrawerChange={({ detail }) => setActiveDrawerId(detail.activeDrawerId)}
        breadcrumbs={values.breadcrumbs ? breadcrumbs : undefined}
        minContentWidth={240}
        content={content}
      />
    </Screen>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('navigation', 'Navegação aberta', false, { prop: 'navigationOpen' }),
    bool('breadcrumbs', 'Trilha', true, { prop: 'breadcrumbs' }),
    bool('tools', 'Painel de ajuda', true, { prop: 'toolsHide' }),
    bool('drawers', 'Painel extra', true, { prop: 'drawers' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.navigation}-${values.drawers}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          App layout com uma <b>barra de ferramentas</b> que reúne os botões de navegação, trilha e painéis. Indicado para
          telas produtivas, de muita interação.
        </>
      }
      sections={[
        {
          title: 'Barra com conteúdo',
          good: { caption: 'A barra leva trilha e painéis úteis.', node: <Wireframe bar={['Menu', 'Início / Filas', 'Registros', 'Info']} main="Conteúdo" /> },
          bad: { caption: 'Barra só com navegação e ajuda desperdiça uma faixa da tela.', node: <Wireframe bar={['Menu', 'Info']} main="Conteúdo" /> },
        },
      ]}
      tips={['Use um só tipo de App layout no produto.', 'Não aninhe um App layout em outro.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AppLayoutToolbar', 'SideNavigation', ...(v.tools ? ['HelpPanel'] : []), ...(v.breadcrumbs ? ['BreadcrumbGroup'] : []), ...(v.drawers ? ['Drawer'] : [])],
      extraImports: [useStateImport],
      setup: [
        `const [navigationOpen, setNavigationOpen] = useState(${!!v.navigation})`,
        on('drawers', v.drawers, 'const [activeDrawerId, setActiveDrawerId] = useState<string | null>(null)'),
      ],
      body: [
        '<AppLayoutToolbar',
        "  navigation={<SideNavigation items={[{ type: 'link', text: 'Filas', href: '/filas' }]} />}",
        line('  navigationOpen={navigationOpen}', 'navigation'),
        '  onNavigationChange={({ detail }) => setNavigationOpen(detail.open)}',
        on('breadcrumbs', v.breadcrumbs, "  breadcrumbs={<BreadcrumbGroup items={[{ text: 'Início', href: '/' }, { text: 'Filas', href: '/filas' }]} />}"),
        on('tools', v.tools, '  tools={<HelpPanel header={<h2>Filas</h2>}>Ajuda da página.</HelpPanel>}'),
        on('tools', !v.tools, '  toolsHide'),
        on('drawers', v.drawers, '  drawers={[{'),
        on('drawers', v.drawers, "    id: 'registros',"),
        on('drawers', v.drawers, '    content: <Drawer header={<h2>Registros</h2>}>Sem erros.</Drawer>,'),
        on('drawers', v.drawers, "    trigger: { iconName: 'script' },"),
        on('drawers', v.drawers, "    ariaLabels: { drawerName: 'Registros', triggerButton: 'Abrir registros', closeButton: 'Fechar' },"),
        on('drawers', v.drawers, '  }]}'),
        on('drawers', v.drawers, '  activeDrawerId={activeDrawerId}'),
        on('drawers', v.drawers, '  onDrawerChange={({ detail }) => setActiveDrawerId(detail.activeDrawerId)}'),
        '  content={<div>Conteúdo da página</div>}',
        '/>',
      ],
    }),
  props: propTable<AppLayoutToolbarProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'Conteúdo principal.' },
    { name: 'navigation', type: 'ReactNode', default: '—', description: 'Navegação lateral.' },
    { name: 'navigationOpen', type: 'boolean', default: '—', description: 'Navegação aberta.' },
    { name: 'navigationTriggerHide', type: 'boolean', default: '—', description: 'Esconde o botão de navegação.' },
    { name: 'breadcrumbs', type: 'ReactNode', default: '—', description: 'Trilha, dentro da barra.' },
    { name: 'tools', type: 'ReactNode', default: '—', description: 'Painel de ajuda.' },
    { name: 'drawers', type: 'ReadonlyArray<{ id; content; trigger; ariaLabels; resizable; badge }>', default: '—', description: 'Painéis extras.' },
    { name: 'activeDrawerId', type: 'string | null', default: '—', description: 'Painel aberto.' },
    { name: 'onDrawerChange', type: '({ detail: { activeDrawerId } }) => void', default: '—', description: 'Troca de painel.' },
    { name: 'splitPanel', type: 'ReactNode', default: '—', description: 'Painel dividido.' },
    { name: 'notifications', type: 'ReactNode', default: '—', description: 'Avisos.' },
  ]),
}

export default doc
