import { NavList } from '@primer/react'
import { GearIcon, PeopleIcon, ShieldIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const pages = [
  { label: 'Geral', icon: GearIcon },
  { label: 'Acesso', icon: PeopleIcon },
  { label: 'Segurança', icon: ShieldIcon },
]

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState('Geral')
  const item = (label: string, Icon?: typeof GearIcon) => (
    <NavList.Item key={label} href="#/primer/navlist" aria-current={current === label ? 'page' : undefined} onClick={(e) => (e.preventDefault(), setCurrent(label))}>
      {Icon && values.icons ? <NavList.LeadingVisual><Icon /></NavList.LeadingVisual> : null}
      {label}
    </NavList.Item>
  )
  return (
    <div style={{ width: 'min(260px, 100%)' }}>
      <NavList aria-label="Configurações">
        {values.group ? <NavList.Group title="Repositório">{pages.map((p) => item(p.label, p.icon))}</NavList.Group> : pages.map((p) => item(p.label, p.icon))}
        {values.sub ? (
          <NavList.Item defaultOpen>
            Automação
            <NavList.SubNav>
              {item('Actions')}
              {item('Webhooks')}
            </NavList.SubNav>
          </NavList.Item>
        ) : null}
      </NavList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('icons', 'Ícones', true, { prop: false }), bool('group', 'Grupo com título', false, { prop: false }), bool('sub', 'Submenu', true, { prop: false })],
  Preview: ({ values }) => <Demo key={String(values.sub)} values={values} />,
  Usage: () => <Usage intro="Navegação vertical entre páginas relacionadas, em geral na barra lateral." tips={['Marque a página atual com aria-current="page".', 'Cada item muda o endereço.', 'No máximo um nível de submenu fácil de ler.']} />,
  code: (v) =>
    example({
      imports: ['NavList'],
      body: jsx('NavList', [], [
        ...(v.group ? [line('<NavList.Group title="Repositório">', 'group')] : []),
        line('<NavList.Item href="/settings" aria-current="page">'),
        ...(v.icons ? [line('  <NavList.LeadingVisual><GearIcon /></NavList.LeadingVisual>', 'icons')] : []),
        line('  Geral'),
        line('</NavList.Item>'),
        ...(v.group ? [line('</NavList.Group>', 'group')] : []),
        ...(v.sub ? [line('<NavList.Item defaultOpen>', 'sub'), line('  Automação'), line('  <NavList.SubNav>'), line('    <NavList.Item href="/actions">Actions</NavList.Item>'), line('  </NavList.SubNav>'), line('</NavList.Item>')] : []),
      ]),
      extraImports: [!!v.icons && { key: 'icons', text: "import { GearIcon } from '@primer/octicons-react'" }],
    }),
  props: propTable<ComponentProps<typeof NavList.Item>>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino (em Item).' },
    { name: 'aria-current', type: "'page' | false", default: 'false', description: 'Página atual (em Item).' },
    { name: 'defaultOpen', type: 'boolean', default: '—', description: 'Submenu já aberto (em Item).' },
    { name: 'as', type: 'elemento', default: "'a'", description: 'Troque pelo Link do seu roteador.' },
  ]),
}
export default doc
