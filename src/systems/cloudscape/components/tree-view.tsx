import { useState } from 'react'
import Button from '@cloudscape-design/components/button'
import Icon from '@cloudscape-design/components/icon'
import TreeView, { type TreeViewProps } from '@cloudscape-design/components/tree-view'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

interface Node {
  id: string
  name: string
  children?: Node[]
}

const tree: Node[] = [
  { id: 'src', name: 'src', children: [{ id: 'api', name: 'api', children: [{ id: 'rotas', name: 'rotas.ts' }] }, { id: 'main', name: 'main.ts' }] },
  { id: 'docs', name: 'docs', children: [{ id: 'guia', name: 'guia.md' }] },
  { id: 'readme', name: 'README.md' },
]

function Demo({ values }: { values: Values }) {
  const [expanded, setExpanded] = useState<string[]>(['src'])
  return (
    <div className="cs-field">
      <TreeView<Node>
        ariaLabel="Arquivos do projeto"
        items={tree}
        getItemId={(n) => n.id}
        getItemChildren={(n) => n.children ?? []}
        expandedItems={expanded}
        onItemToggle={({ detail }) => setExpanded((list) => (detail.expanded ? [...list, detail.id] : list.filter((id) => id !== detail.id)))}
        connectorLines={values.lines ? 'vertical' : 'none'}
        renderItem={(n) => ({
          content: n.name,
          icon: values.icons ? <Icon name={n.children ? 'folder' : 'file'} /> : undefined,
          secondaryContent: values.secondary && !n.children ? '2 kB' : undefined,
          actions: values.actions && !n.children ? <Button variant="inline-icon" iconName="download" ariaLabel={`Baixar ${n.name}`} /> : undefined,
        })}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('icons', 'Ícones', true, { prop: 'renderItem' }),
    bool('lines', 'Linhas de ligação', false, { prop: 'connectorLines' }),
    bool('secondary', 'Texto secundário', false, { prop: 'renderItem' }),
    bool('actions', 'Ações por item', false, { prop: 'renderItem' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Itens em <b>hierarquia</b>, que abrem e fecham, como pastas. Para dados com várias colunas, considere uma tabela
          com linhas que expandem.
        </>
      }
      sections={[
        {
          title: 'Ícones',
          good: { caption: 'Todos os itens têm ícone, ou nenhum.', node: <Demo values={{ icons: true }} /> },
          bad: { caption: 'Sem ícone nem linha, a hierarquia funda se perde.', node: <Demo values={{}} /> },
        },
      ]}
      tips={['Para ações de cada item, use botões em linha.', 'Em árvores fundas, prefira rolar na horizontal a quebrar tudo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TreeView', ...(v.icons ? ['Icon'] : []), ...(v.actions ? ['Button'] : [])],
      extraImports: [useStateImport],
      setup: [
        'type Node = { id: string; name: string; children?: Node[] }',
        "const items: Node[] = [{ id: 'src', name: 'src', children: [{ id: 'main', name: 'main.ts' }] }]",
        "const [expanded, setExpanded] = useState(['src'])",
        '',
      ],
      body: [
        '<TreeView<Node>',
        '  ariaLabel="Arquivos do projeto"',
        '  items={items}',
        '  getItemId={(node) => node.id}',
        '  getItemChildren={(node) => node.children ?? []}',
        '  expandedItems={expanded}',
        '  onItemToggle={({ detail }) => setExpanded((list) => (detail.expanded ? [...list, detail.id] : list.filter((id) => id !== detail.id)))}',
        on('lines', v.lines, '  connectorLines="vertical"'),
        '  renderItem={(node) => ({',
        '    content: node.name,',
        on('icons', v.icons, "    icon: <Icon name={node.children ? 'folder' : 'file'} />,"),
        on('secondary', v.secondary, "    secondaryContent: node.children ? undefined : '2 kB',"),
        on('actions', v.actions, '    actions: <Button variant="inline-icon" iconName="download" ariaLabel={`Baixar ${node.name}`} />,'),
        '  })}',
        '/>',
      ],
    }),
  props: propTable<TreeViewProps<Node>>()([
    { name: 'items', type: 'ReadonlyArray<T>', default: '—', description: 'Itens do primeiro nível.' },
    { name: 'getItemId', type: '(item) => string', default: '—', description: 'Identificador.' },
    { name: 'getItemChildren', type: '(item) => T[]', default: '—', description: 'Filhos.' },
    { name: 'renderItem', type: '(item) => { content; icon; secondaryContent; actions; announcementLabel }', default: '—', description: 'Desenho de cada item.' },
    { name: 'expandedItems', type: 'ReadonlyArray<string>', default: '—', description: 'Itens abertos.' },
    { name: 'onItemToggle', type: '({ detail: { id, expanded } }) => void', default: '—', description: 'Abrir ou fechar.' },
    { name: 'connectorLines', type: "'none' | 'vertical'", default: "'none'", description: 'Linhas de ligação.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome da árvore.' },
  ]),
}

export default doc
