import { useState } from 'react'
import { BottomNavigation, NavItem, type BottomNavigationProps } from 'baseui/bottom-navigation'
import { Calendar, Menu, Search, Show, Upload } from 'baseui/icon'
import { line, propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, state, useStateImport } from '../kit'

const items = [
  ['Início', Search, 'Search'],
  ['Viagens', Calendar, 'Calendar'],
  ['Conta', Menu, 'Menu'],
  ['Mapa', Show, 'Show'],
  ['Envios', Upload, 'Upload'],
] as const

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState(0)
  return (
    <div style={{ width: 380, maxWidth: '100%', height: 200, position: 'relative', contain: 'layout' }}>
      <BottomNavigation activeKey={active} onChange={({ activeKey }) => setActive(activeKey)}>
        {items.slice(0, Number(values.count)).map(([title, icon]) => (
          <NavItem key={title} title={title} icon={icon}>
            <p style={{ textAlign: 'center' }}>Tela: {title}</p>
          </NavItem>
        ))}
      </BottomNavigation>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [choice('count', 'Itens', '3', [['3', '3'], ['4', '4'], ['5', '5']], { prop: 'children' })],
  Preview: ({ values }) => <Demo key={String(values.count)} values={values} />,
  Usage: () => <Usage intro="Barra no rodapé do celular para trocar entre as áreas principais do aplicativo." tips={['De três a cinco áreas.', 'Só para celular: no computador, prefira o topo ou a lateral.', 'Ícone sempre com texto.']} />,
  code: (v) => {
    const shown = items.slice(0, Number(v.count))
    return example({
      from: 'bottom-navigation',
      imports: ['BottomNavigation', 'NavItem'],
      extraImports: [useStateImport, { key: 'count', text: `import { ${shown.map((i) => i[2]).join(', ')} } from 'baseui/icon'` }],
      setup: [state('active', '0')],
      body: [
        line('<BottomNavigation activeKey={active} onChange={({ activeKey }) => setActive(activeKey)}>'),
        ...shown.map(([title, , icon]) => ({ key: 'count', text: `  <NavItem title="${title}" icon={${icon}}>Tela: ${title}</NavItem>` })),
        line('</BottomNavigation>'),
      ],
    })
  },
  props: propTable<BottomNavigationProps>()([
    { name: 'children', type: 'NavItem[]', default: '—', description: 'Cada NavItem tem title, icon e a tela como filho.' },
    { name: 'activeKey', type: 'number', default: '0', description: 'Índice da área atual.' },
    { name: 'onChange', type: '({ activeKey }) => void', default: '—', description: 'Troca de área.' },
  ]),
}
export default doc
