import { useState } from 'react'
import { Nav, NavExpandable, NavGroup, NavItem, NavList, type NavProps } from '@patternfly/react-core'
import { CogIcon, CubesIcon, HomeIcon, UsersIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, icons, lines, state, useStateImport } from '../kit'

const items = [
  { id: 'inicio', label: 'Início', icon: <HomeIcon /> },
  { id: 'projetos', label: 'Projetos', icon: <CubesIcon /> },
  { id: 'pessoas', label: 'Pessoas', icon: <UsersIcon /> },
]

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState('inicio')
  const horizontal = String(values.variant).startsWith('horizontal')
  const shown = items.slice(0, Number(values.count ?? items.length))
  const item = (i: (typeof items)[number]) => (
    <NavItem key={i.id} itemId={i.id} isActive={active === i.id} to={`#${i.id}`} icon={values.icons ? i.icon : undefined}>
      {i.label}
    </NavItem>
  )
  return (
    <NoNavigation className={horizontal ? 'ptf-full' : 'ptf-field'}>
      <Nav aria-label="Principal" variant={values.variant as NavProps['variant']} onSelect={(_, r) => setActive(String(r.itemId))}>
        <NavList>
          {!horizontal && values.structure === 'grouped' ? (
            <>
              <NavGroup title="Trabalho">{items.slice(0, 2).map(item)}</NavGroup>
              <NavGroup title="Administração">{items.slice(2).map(item)}</NavGroup>
            </>
          ) : (
            shown.map(item)
          )}
          {!horizontal && values.structure === 'expandable' && (
            <NavExpandable title="Configurações" isActive={active === 'geral' || active === 'acesso'} isExpanded icon={values.icons ? <CogIcon /> : undefined}>
              <NavItem itemId="geral" isActive={active === 'geral'} to="#geral">
                Geral
              </NavItem>
              <NavItem itemId="acesso" isActive={active === 'acesso'} to="#acesso">
                Acesso
              </NavItem>
            </NavExpandable>
          )}
        </NavList>
      </Nav>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Direção', 'default', [['default', 'Vertical'], ['horizontal', 'Horizontal'], ['horizontal-subnav', 'Subnavegação']], { prop: 'variant' }),
    choice('structure', 'Estrutura', 'flat', [['flat', 'Simples'], ['grouped', 'Em grupos'], ['expandable', 'Com subitens']], { hint: 'Grupos e subitens só valem na vertical.' }),
    bool('icons', 'Ícones', false),
  ],
  Preview: ({ values }) => <Demo key={String(values.structure)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O <b>menu principal</b> do aplicativo. Vertical na lateral quando há muitos destinos ou mais de um nível; horizontal quando são poucos.
        </>
      }
      sections={[
        {
          title: 'Poucos destinos',
          good: { caption: 'Menos de cinco itens e um nível só: na horizontal.', node: <Demo values={{ variant: 'horizontal', structure: 'flat', count: 2 }} /> },
          bad: {
            caption: 'Muitos itens na horizontal acabam escondidos atrás de setas.',
            node: (
              <NoNavigation className="ptf-field">
                <Nav aria-label="Exemplo com muitos itens" variant="horizontal">
                  <NavList>
                    {['Início', 'Projetos', 'Pessoas', 'Relatórios', 'Faturas', 'Integrações'].map((t) => (
                      <NavItem key={t} to="#x">
                        {t}
                      </NavItem>
                    ))}
                  </NavList>
                </Nav>
              </NoNavigation>
            ),
          },
        },
      ]}
      tips={[
        'Cinco itens ou mais, ou um segundo nível: use a vertical, que também se comporta melhor no celular.',
        'Trate o mesmo nível sempre do mesmo jeito: não misture subitens que abrem, menus laterais e navegação em profundidade.',
        'O item atual precisa estar marcado (isActive).',
      ]}
    />
  ),
  code: (v) => {
    const horizontal = String(v.variant).startsWith('horizontal')
    const grouped = !horizontal && v.structure === 'grouped'
    const expandable = !horizontal && v.structure === 'expandable'
    const item = (pad: string, id: string, label: string, icon: string) =>
      `${pad}<NavItem itemId="${id}" to="#${id}" isActive={active === '${id}'}${v.icons ? ` icon={<${icon} />}` : ''}>${label}</NavItem>`
    return example({
      imports: ['Nav', 'NavList', 'NavItem', ...(grouped ? ['NavGroup'] : []), ...(expandable ? ['NavExpandable'] : [])],
      extraImports: [useStateImport, icons(!!v.icons && 'HomeIcon', !!v.icons && 'CubesIcon', !!v.icons && 'UsersIcon', !!v.icons && expandable && 'CogIcon')],
      setup: [state('active', "'inicio'")],
      body: lines(
        ['<Nav', 'variant'],
        '  aria-label="Principal"',
        v.variant !== 'default' && [`  variant="${v.variant}"`, 'variant'],
        '  onSelect={(_, item) => setActive(String(item.itemId))}',
        '>',
        '  <NavList>',
        grouped && ['    <NavGroup title="Trabalho">', 'structure'],
        item(grouped ? '      ' : '    ', 'inicio', 'Início', 'HomeIcon'),
        item(grouped ? '      ' : '    ', 'projetos', 'Projetos', 'CubesIcon'),
        grouped && '    </NavGroup>',
        grouped && '    <NavGroup title="Administração">',
        item(grouped ? '      ' : '    ', 'pessoas', 'Pessoas', 'UsersIcon'),
        grouped && '    </NavGroup>',
        expandable && [`    <NavExpandable title="Configurações"${v.icons ? ' icon={<CogIcon />}' : ''} isActive={active === 'geral'}>`, 'structure'],
        expandable && "      <NavItem itemId=\"geral\" to=\"#geral\" isActive={active === 'geral'}>Geral</NavItem>",
        expandable && '    </NavExpandable>',
        '  </NavList>',
        '</Nav>',
      ),
    })
  },
  props: propTable<NavProps>()([
    { name: 'variant', type: "'default' | 'horizontal' | 'horizontal-subnav' | 'docked'", default: "'default'", description: 'Direção do menu; docked é a barra estreita só de ícones.' },
    { name: 'onSelect', type: '(event, { itemId, groupId, to }) => void', default: '—', description: 'Item escolhido.' },
    { name: 'onToggle', type: '(event, { groupId, isExpanded }) => void', default: '—', description: 'Abrir e fechar de um NavExpandable.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome do menu; use nomes diferentes quando houver dois.' },
  ]),
}

export default doc
