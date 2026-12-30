import { useState } from 'react'
import { AppNavBar, setItemActive, type AppNavBarProps, type NavItem } from 'baseui/app-nav-bar'
import { jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [items, setItems] = useState<NavItem[]>([
    { label: 'Viagens', active: true },
    { label: 'Ajuda', children: [{ label: 'Objetos perdidos' }, { label: 'Cobranças' }] },
  ])
  return (
    <div style={{ width: '100%' }}>
      <AppNavBar
        title={String(values.title)}
        mainItems={items}
        onMainItemSelect={(item) => setItems((prev) => setItemActive(prev, item))}
        username={values.user ? 'Ana Souza' : undefined}
        usernameSubtitle={values.user ? 'Nota 4,9' : undefined}
        userItems={values.user ? [{ label: 'Perfil' }, { label: 'Sair' }] : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [txt('title', 'Nome do produto', 'Mobilidade'), bool('user', 'Menu da pessoa', true, { prop: 'username' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Barra do topo pronta: nome do produto, navegação principal com um segundo nível e o menu da pessoa."
      tips={['Em telas menores que 1136 px, os itens vão para um menu lateral.', 'Se precisar montar a barra peça por peça, use Header navigation.']}
    />
  ),
  code: (v) =>
    example({
      from: 'app-nav-bar',
      imports: ['AppNavBar', 'setItemActive', 'type NavItem'],
      extraImports: [useStateImport],
      setup: [state('items', "[{ label: 'Viagens', active: true }, { label: 'Ajuda' }]", 'NavItem[]')],
      body: jsx('AppNavBar', [
        str('title', v.title),
        { text: 'mainItems={items}' },
        { text: 'onMainItemSelect={(item) => setItems((prev) => setItemActive(prev, item))}' },
        !!v.user && { key: 'user', text: 'username="Ana Souza"' },
        !!v.user && { key: 'user', text: "userItems={[{ label: 'Perfil' }, { label: 'Sair' }]}" },
      ]),
    }),
  props: propTable<AppNavBarProps>()([
    { name: 'title', type: 'nó', default: '—', description: 'Nome do produto.' },
    { name: 'mainItems', type: 'NavItem[]', default: '[]', description: 'Itens, com children para o segundo nível.' },
    { name: 'onMainItemSelect', type: '(item) => void', default: '—', description: 'Escolha na navegação.' },
    { name: 'username', type: 'string', default: '—', description: 'Nome da pessoa.' },
    { name: 'userItems', type: 'NavItem[]', default: '[]', description: 'Itens do menu da pessoa.' },
    { name: 'onUserItemSelect', type: '(item) => void', default: '—', description: 'Escolha no menu da pessoa.' },
  ]),
}
export default doc
