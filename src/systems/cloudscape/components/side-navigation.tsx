import { useState } from 'react'
import Badge from '@cloudscape-design/components/badge'
import SideNavigation, { type SideNavigationProps } from '@cloudscape-design/components/side-navigation'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on, useStateImport } from '../kit'

const items = (v: Values): SideNavigationProps.Item[] => [
  { type: 'link', text: 'Visão geral', href: '#/visao' },
  { type: 'link', text: 'Filas', href: '#/filas', info: v.badge ? <Badge color="blue">Novo</Badge> : undefined },
  ...(v.section
    ? [{ type: 'section' as const, text: 'Monitoramento', items: [{ type: 'link' as const, text: 'Métricas', href: '#/metricas' }, { type: 'link' as const, text: 'Alarmes', href: '#/alarmes' }] }]
    : []),
  ...(v.group
    ? [{ type: 'expandable-link-group' as const, text: 'Configurações', href: '#/config', items: [{ type: 'link' as const, text: 'Acesso', href: '#/acesso' }] }]
    : []),
  ...(v.external ? [{ type: 'divider' as const }, { type: 'link' as const, text: 'Documentação', href: 'https://cloudscape.design/', external: true }] : []),
]

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState('#/filas')
  return (
    <NoNavigation className="cs-field">
      <SideNavigation
        header={{ text: String(values.header), href: '#/' }}
        activeHref={active}
        items={items(values)}
        onFollow={(event) => {
          event.preventDefault()
          if (!event.detail.external) setActive(event.detail.href)
        }}
      />
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Serviço de filas', { prop: 'header' }),
    bool('section', 'Seção com título', true, { prop: 'items' }),
    bool('group', 'Grupo que expande', true, { prop: 'items' }),
    bool('badge', 'Selo "Novo"', false, { prop: 'items' }),
    bool('external', 'Link externo após divisor', true, { prop: 'items' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Os links entre as <b>páginas da aplicação</b>, organizados conforme a arquitetura de informação, que também define a
          trilha.
        </>
      }
      sections={[
        {
          title: 'Links para fora',
          good: { caption: 'Separados e marcados como externos.', node: <Demo values={{ header: 'Filas', external: true }} /> },
          bad: {
            caption: 'Misturados aos internos, sem aviso.',
            node: <NoNavigation><SideNavigation items={[{ type: 'link', text: 'Filas', href: '#/a' }, { type: 'link', text: 'Blog da empresa', href: '#/b' }, { type: 'link', text: 'Alarmes', href: '#/c' }]} /></NoNavigation>,
          },
        },
      ]}
      tips={['Use divisores com parcimônia.', 'Mantenha o selo "Novo" por cerca de 30 dias.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SideNavigation', ...(v.badge ? ['Badge'] : [])],
      extraImports: [useStateImport],
      setup: ["const [active, setActive] = useState('#/filas')", ''],
      body: [
        '<SideNavigation',
        line(`  header={{ text: ${JSON.stringify(v.header)}, href: '#/' }}`, 'header'),
        '  activeHref={active}',
        '  onFollow={(event) => {',
        '    event.preventDefault()',
        '    setActive(event.detail.href)',
        '  }}',
        '  items={[',
        line(`    { type: 'link', text: 'Filas', href: '#/filas'${v.badge ? ", info: <Badge color=\"blue\">Novo</Badge>" : ''} },`, v.badge ? 'badge' : undefined),
        on('section', v.section, "    { type: 'section', text: 'Monitoramento', items: [{ type: 'link', text: 'Alarmes', href: '#/alarmes' }] },"),
        on('group', v.group, "    { type: 'expandable-link-group', text: 'Configurações', href: '#/config', items: [{ type: 'link', text: 'Acesso', href: '#/acesso' }] },"),
        on('external', v.external, "    { type: 'divider' },"),
        on('external', v.external, "    { type: 'link', text: 'Documentação', href: 'https://cloudscape.design/', external: true },"),
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<SideNavigationProps>()([
    { name: 'header', type: '{ text; href; logo }', default: '—', description: 'Nome do serviço.' },
    { name: 'items', type: 'ReadonlyArray<link | section | link-group | expandable-link-group | divider>', default: '[]', description: 'Os destinos.' },
    { name: 'activeHref', type: 'string', default: '—', description: 'Página atual.' },
    { name: 'onFollow', type: '({ detail }) => void', default: '—', description: 'Clique num link, para roteadores.' },
    { name: 'onChange', type: '({ detail }) => void', default: '—', description: 'Seção aberta ou fechada.' },
    { name: 'collapsed', type: 'boolean', default: 'false', description: 'Versão recolhida, só com ícones.' },
    { name: 'itemsControl', type: 'ReactNode', default: '—', description: 'Controle acima dos itens, como um seletor de ambiente.' },
  ]),
}

export default doc
