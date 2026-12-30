import { useState } from 'react'
import { Button, TreeView, type TreeViewDataItem, type TreeViewProps } from '@patternfly/react-core'
import { CogIcon, FolderIcon, FolderOpenIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines, state, useStateImport } from '../kit'

const tree: TreeViewDataItem[] = [
  {
    id: 'src',
    name: 'src',
    children: [
      { id: 'componentes', name: 'componentes', children: [{ id: 'botao', name: 'botao.tsx' }, { id: 'menu', name: 'menu.tsx' }] },
      { id: 'app', name: 'app.tsx' },
    ],
  },
  { id: 'docs', name: 'docs', children: [{ id: 'leia', name: 'leia-me.md' }] },
]

const ids = (item: TreeViewDataItem): string[] => [item.id!, ...(item.children?.flatMap(ids) ?? [])]

function Demo({ values }: { values: Values }) {
  const [active, setActive] = useState<TreeViewDataItem>()
  const [checked, setChecked] = useState<string[]>([])
  const decorate = (items: TreeViewDataItem[]): TreeViewDataItem[] =>
    items.map((i) => {
      const all = ids(i)
      const on = all.filter((id) => checked.includes(id)).length
      return {
        ...i,
        hasCheckbox: values.hasCheckboxes as boolean,
        checkProps: values.hasCheckboxes ? { 'aria-label': `Marcar ${i.name}`, checked: on === all.length ? true : on ? null : false } : undefined,
        hasBadge: !!values.hasBadges && !!i.children,
        customBadgeContent: i.children?.length,
        action: values.action && i.id === 'docs' ? <Button variant="plain" aria-label="Configurar pasta" icon={<CogIcon />} /> : undefined,
        children: i.children && decorate(i.children),
      }
    })
  return (
    <div className="ptf-field">
      <TreeView
        key={String(values.allExpanded)}
        aria-label="Arquivos"
        data={decorate(tree)}
        activeItems={active ? [active] : []}
        onSelect={(_, item) => setActive(item)}
        onCheck={(e, item) => {
          const on = (e.target as HTMLInputElement).checked
          const all = ids(item)
          setChecked(on ? [...new Set([...checked, ...all])] : checked.filter((id) => !all.includes(id)))
        }}
        hasSelectableNodes={values.hasCheckboxes as boolean}
        hasGuides={values.hasGuides as boolean}
        defaultAllExpanded={values.allExpanded as boolean}
        icon={values.icons ? <FolderIcon /> : undefined}
        expandedIcon={values.icons ? <FolderOpenIcon /> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('allExpanded', 'Tudo aberto', true, { prop: 'defaultAllExpanded' }),
    bool('hasGuides', 'Linhas-guia', false, { prop: 'hasGuides' }),
    bool('hasCheckboxes', 'Caixas de seleção', false, { prop: 'hasCheckbox' }),
    bool('hasBadges', 'Contadores', false, { prop: 'hasBadge' }),
    bool('icons', 'Ícones de pasta', false, { prop: 'icon' }),
    bool('action', 'Ação num item', false, { prop: 'action' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra uma <b>hierarquia</b> que se abre e fecha, como pastas e arquivos.
        </>
      }
      sections={[
        {
          title: 'Há hierarquia?',
          good: { caption: 'Itens dentro de itens.', node: <Demo values={{ allExpanded: true, hasGuides: true }} /> },
          bad: {
            caption: 'Sem níveis, uma lista simples ou um campo de seleção resolve.',
            node: (
              <div className="ptf-field">
                <TreeView aria-label="Exemplo ruim" data={[{ id: 'a', name: 'Pequeno' }, { id: 'b', name: 'Médio' }, { id: 'c', name: 'Grande' }]} />
              </div>
            ),
          },
        },
      ]}
      tips={['Hierarquias muito fundas, com centenas de itens, pedem navegação em profundidade.', 'Para comparar dois conjuntos grandes, prefira outra visualização.', 'Relacionados dentro de uma tabela pedem tabela em árvore.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TreeView', ...(v.action ? ['Button'] : [])],
      extraImports: [useStateImport, icons(!!v.icons && 'FolderIcon', !!v.icons && 'FolderOpenIcon', !!v.action && 'CogIcon')],
      setup: [
        ...lines(
          'const data = [',
          '  {',
          "    id: 'src',",
          "    name: 'src',",
          !!v.hasCheckboxes && ["    hasCheckbox: true, // controle checkProps.checked no seu estado", 'hasCheckboxes'],
          !!v.hasBadges && ['    hasBadge: true,', 'hasBadges'],
          !!v.action && ['    action: <Button variant="plain" aria-label="Configurar pasta" icon={<CogIcon />} />,', 'action'],
          "    children: [{ id: 'app', name: 'app.tsx' }],",
          '  },',
          ']',
        ),
        state('active', '[] as typeof data'),
      ],
      body: lines(
        '<TreeView',
        '  aria-label="Arquivos"',
        '  data={data}',
        '  activeItems={active}',
        '  onSelect={(_, item) => setActive([item as (typeof data)[number]])}',
        !!v.allExpanded && ['  defaultAllExpanded', 'allExpanded'],
        !!v.hasGuides && ['  hasGuides', 'hasGuides'],
        !!v.hasCheckboxes && ['  hasSelectableNodes', 'hasCheckboxes'],
        !!v.icons && ['  icon={<FolderIcon />}', 'icons'],
        !!v.icons && '  expandedIcon={<FolderOpenIcon />}',
        '/>',
      ),
    }),
  props: propTable<TreeViewProps>()([
    { name: 'data', type: 'TreeViewDataItem[]', default: '—', description: 'Itens: id, name, children, hasCheckbox, hasBadge, action…' },
    { name: 'activeItems', type: 'TreeViewDataItem[]', default: '—', description: 'Item marcado.' },
    { name: 'onSelect', type: '(event, item, parent) => void', default: '—', description: 'Clique num item.' },
    { name: 'onCheck', type: '(event, item, parent) => void', default: '—', description: 'Caixa de seleção.' },
    { name: 'defaultAllExpanded', type: 'boolean', default: 'false', description: 'Começa aberto.' },
    { name: 'hasGuides', type: 'boolean', default: 'false', description: 'Linhas que ligam os níveis.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone dos itens.' },
    { name: 'expandedIcon', type: 'ReactNode', default: '—', description: 'Ícone quando aberto.' },
  ]),
}

export default doc
