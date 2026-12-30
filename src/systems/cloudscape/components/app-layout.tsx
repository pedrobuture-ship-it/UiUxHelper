import AppLayout, { type AppLayoutProps } from '@cloudscape-design/components/app-layout'
import Flashbar from '@cloudscape-design/components/flashbar'
import { useState } from 'react'
import { line, propTable } from '../../code'
import { bool, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'
import { breadcrumbs, content, help, navigation, Screen, Wireframe } from '../shell'

const types: [AppLayoutProps.ContentType, string][] = [
  ['default', 'Padrão'],
  ['form', 'Formulário'],
  ['table', 'Tabela'],
  ['cards', 'Cartões'],
  ['wizard', 'Assistente'],
  ['dashboard', 'Painel'],
]

function Demo({ values }: { values: Values }) {
  const [navigationOpen, setNavigationOpen] = useState(!!values.navigation)
  const [toolsOpen, setToolsOpen] = useState(false)
  return (
    <Screen>
      <AppLayout
        contentType={values.contentType as AppLayoutProps.ContentType}
        navigation={navigation}
        navigationOpen={navigationOpen}
        onNavigationChange={({ detail }) => setNavigationOpen(detail.open)}
        navigationWidth={220}
        tools={help}
        toolsHide={!values.tools}
        toolsOpen={toolsOpen}
        onToolsChange={({ detail }) => setToolsOpen(detail.open)}
        toolsWidth={220}
        breadcrumbs={values.breadcrumbs ? breadcrumbs : undefined}
        notifications={values.notifications ? <Flashbar items={[{ id: 'a', type: 'success', content: 'Fila criada.' }]} /> : undefined}
        minContentWidth={240}
        content={content}
      />
    </Screen>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('contentType', 'Tipo de conteúdo', 'default', types),
    bool('navigation', 'Navegação aberta', false, { prop: 'navigationOpen' }),
    bool('tools', 'Painel de ajuda', true, { prop: 'toolsHide' }),
    bool('breadcrumbs', 'Trilha', true, { prop: 'breadcrumbs' }),
    bool('notifications', 'Aviso no topo', false, { prop: 'notifications' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.navigation)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A estrutura de uma página de aplicação: navegação lateral, conteúdo, avisos e painéis auxiliares. Para telas de
          trabalho intenso, veja o App layout toolbar.
        </>
      }
      sections={[
        {
          title: 'Orientação',
          good: { caption: 'Trilha e navegação mostram onde a pessoa está.', node: <Wireframe bar={['Início / Filas / pedidos']} side="Navegação" main="Conteúdo" /> },
          bad: { caption: 'Sem trilha nem navegação, a pessoa se perde.', node: <Wireframe main="Conteúdo" /> },
        },
      ]}
      tips={['Não coloque um App layout dentro de outro.', 'Ao mostrar ou tirar avisos, não mexa na rolagem da página.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AppLayout', 'SideNavigation', ...(v.tools ? ['HelpPanel'] : []), ...(v.breadcrumbs ? ['BreadcrumbGroup'] : []), ...(v.notifications ? ['Flashbar'] : [])],
      extraImports: [useStateImport],
      setup: [`const [navigationOpen, setNavigationOpen] = useState(${!!v.navigation})`],
      body: [
        '<AppLayout',
        on('contentType', v.contentType !== 'default', `  contentType="${v.contentType}"`),
        "  navigation={<SideNavigation items={[{ type: 'link', text: 'Filas', href: '/filas' }]} />}",
        line('  navigationOpen={navigationOpen}', 'navigation'),
        '  onNavigationChange={({ detail }) => setNavigationOpen(detail.open)}',
        on('tools', v.tools, '  tools={<HelpPanel header={<h2>Filas</h2>}>Ajuda da página.</HelpPanel>}'),
        on('tools', !v.tools, '  toolsHide'),
        on('breadcrumbs', v.breadcrumbs, "  breadcrumbs={<BreadcrumbGroup items={[{ text: 'Início', href: '/' }, { text: 'Filas', href: '/filas' }]} />}"),
        on('notifications', v.notifications, "  notifications={<Flashbar items={[{ id: 'a', type: 'success', content: 'Fila criada.' }]} />}"),
        '  content={<div>Conteúdo da página</div>}',
        '/>',
      ],
    }),
  props: propTable<AppLayoutProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'Conteúdo principal.' },
    { name: 'contentType', type: "'default' | 'form' | 'table' | 'cards' | 'wizard' | 'dashboard'", default: "'default'", description: 'Ajusta larguras e margens ao tipo de tela.' },
    { name: 'navigation', type: 'ReactNode', default: '—', description: 'Navegação lateral.' },
    { name: 'navigationOpen', type: 'boolean', default: '—', description: 'Navegação aberta.' },
    { name: 'onNavigationChange', type: '({ detail: { open } }) => void', default: '—', description: 'Abrir ou fechar a navegação.' },
    { name: 'tools', type: 'ReactNode', default: '—', description: 'Painel de ajuda.' },
    { name: 'toolsHide', type: 'boolean', default: '—', description: 'Sem painel de ajuda.' },
    { name: 'breadcrumbs', type: 'ReactNode', default: '—', description: 'Trilha.' },
    { name: 'notifications', type: 'ReactNode', default: '—', description: 'Avisos, normalmente um Flashbar.' },
    { name: 'splitPanel', type: 'ReactNode', default: '—', description: 'Painel dividido para detalhes.' },
    { name: 'drawers', type: 'ReadonlyArray<Drawer>', default: '—', description: 'Painéis extras com botão próprio.' },
    { name: 'maxContentWidth', type: 'number', default: '—', description: 'Largura máxima do conteúdo.' },
    { name: 'disableContentPaddings', type: 'boolean', default: '—', description: 'Conteúdo sem margem.' },
  ]),
}

export default doc
