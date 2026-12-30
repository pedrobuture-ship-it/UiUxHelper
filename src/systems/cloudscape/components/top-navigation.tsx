import TopNavigation, { type TopNavigationProps } from '@cloudscape-design/components/top-navigation'
import Input from '@cloudscape-design/components/input'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on } from '../kit'

const utilities = (v: Values): TopNavigationProps.Utility[] => [
  ...(v.notifications ? [{ type: 'button' as const, iconName: 'notification' as const, ariaLabel: 'Avisos', title: 'Avisos', badge: true, disableUtilityCollapse: false }] : []),
  ...(v.settings ? [{ type: 'button' as const, iconName: 'settings' as const, ariaLabel: 'Configurações', title: 'Configurações' }] : []),
  ...(v.docs ? [{ type: 'button' as const, text: 'Documentação', href: 'https://cloudscape.design/', external: true, externalIconAriaLabel: '(abre em nova aba)' }] : []),
  {
    type: 'menu-dropdown' as const,
    text: 'Ana Souza',
    description: 'ana@exemplo.com',
    iconName: 'user-profile' as const,
    items: [
      { id: 'perfil', text: 'Perfil' },
      { id: 'sair', text: 'Sair' },
    ],
  },
]

function Demo({ values }: { values: Values }) {
  return (
    <NoNavigation className="cs-full">
      <TopNavigation
        identity={{ href: '#', title: String(values.title) }}
        utilities={utilities(values)}
        search={values.search ? <Input type="search" value="" placeholder="Buscar" ariaLabel="Buscar" onChange={() => {}} /> : undefined}
        visualContext={values.darkBar ? 'top-navigation' : 'none'}
      />
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Nome da aplicação', 'Painel de filas', { prop: 'identity' }),
    bool('search', 'Busca', false, { prop: 'search' }),
    bool('notifications', 'Avisos', true, { prop: 'utilities' }),
    bool('settings', 'Configurações', true, { prop: 'utilities' }),
    bool('docs', 'Link externo', false, { prop: 'utilities' }),
    bool('darkBar', 'Barra sempre escura', true, { prop: 'visualContext' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          A barra <b>global</b> da aplicação, igual em todas as páginas: nome, busca e utilitários como avisos e conta.
        </>
      }
      sections={[
        {
          title: 'Utilitários',
          good: { caption: 'Poucos ícones conhecidos e o resto agrupado num menu.', node: <Demo values={{ title: 'Painel', settings: true, darkBar: true }} /> },
          bad: { caption: 'Muitos itens soltos disputam espaço.', node: <Demo values={{ title: 'Painel', settings: true, notifications: true, docs: true, search: true, darkBar: true }} /> },
        },
      ]}
      tips={['Ações como "Sair" ficam só aqui.', 'Menus sem texto no botão precisam de título dentro do menu.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TopNavigation', ...(v.search ? ['Input'] : [])],
      body: [
        '<TopNavigation',
        line(`  identity={{ href: '/', title: ${JSON.stringify(v.title)} }}`, 'title'),
        on('search', v.search, '  search={<Input type="search" value="" placeholder="Buscar" ariaLabel="Buscar" onChange={() => {}} />}'),
        on('darkBar', !v.darkBar, '  visualContext="none"'),
        '  utilities={[',
        on('notifications', v.notifications, "    { type: 'button', iconName: 'notification', ariaLabel: 'Avisos', badge: true },"),
        on('settings', v.settings, "    { type: 'button', iconName: 'settings', ariaLabel: 'Configurações' },"),
        on('docs', v.docs, "    { type: 'button', text: 'Documentação', href: 'https://cloudscape.design/', external: true },"),
        "    { type: 'menu-dropdown', text: 'Ana Souza', iconName: 'user-profile', items: [{ id: 'sair', text: 'Sair' }] },",
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<TopNavigationProps>()([
    { name: 'identity', type: '{ href; title; logo; onFollow }', default: '—', description: 'Nome da aplicação e link para o início.' },
    { name: 'utilities', type: 'ReadonlyArray<button | menu-dropdown>', default: '[]', description: 'Ações globais à direita.' },
    { name: 'search', type: 'ReactNode', default: '—', description: 'Campo de busca.' },
    { name: 'visualContext', type: "'top-navigation' | 'none'", default: "'top-navigation'", description: 'Aparência própria da barra.' },
    { name: 'i18nStrings', type: 'TopNavigationProps.I18nStrings', default: '—', description: 'Textos do menu recolhido.' },
  ]),
}

export default doc
