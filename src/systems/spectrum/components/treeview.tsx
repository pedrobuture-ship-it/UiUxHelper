import { Collection, Text, TreeView, TreeViewItem, TreeViewItemContent, type TreeViewProps } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import File from '@react-spectrum/s2/icons/File'
import Folder from '@react-spectrum/s2/icons/Folder'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = TreeViewProps<object>

interface Node {
  id: string
  name: string
  children: Node[]
}

const data: Node[] = [
  {
    id: 'projetos',
    name: 'Projetos',
    children: [
      { id: 'site', name: 'Site novo', children: [{ id: 'briefing', name: 'Briefing', children: [] }] },
      { id: 'orcamento', name: 'Orçamento', children: [] },
    ],
  },
  { id: 'fotos', name: 'Fotos', children: [{ id: 'capa', name: 'Capa', children: [] }] },
]

function renderItem(item: Node, icons: boolean) {
  return (
    <TreeViewItem id={item.id} textValue={item.name}>
      <TreeViewItemContent>
        {icons ? item.children.length ? <Folder /> : <File /> : null}
        <Text>{item.name}</Text>
      </TreeViewItemContent>
      <Collection items={item.children}>{(child) => renderItem(child, icons)}</Collection>
    </TreeViewItem>
  )
}

const toProps = (v: Values) => ({
  selectionMode: v.selectionMode as Props['selectionMode'],
  selectionStyle: v.selectionStyle as Props['selectionStyle'],
  disabledKeys: v.isDisabled ? ['fotos'] : [],
})

const doc: ComponentDoc = {
  controls: [
    choice('selectionMode', 'Seleção', 'none', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiple', 'Várias']]),
    choice('selectionStyle', 'Marca da seleção', 'checkbox', [['checkbox', 'Caixa'], ['highlight', 'Destaque', 'Como num explorador de arquivos.']]),
    bool('icons', 'Ícones', true, { prop: false }),
    bool('isDisabled', 'Uma pasta desativada', false, { prop: 'disabledKeys' }),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <TreeView
        key={String(values.selectionMode) + values.icons}
        aria-label="Arquivos"
        {...toProps(values)}
        defaultExpandedKeys={['projetos']}
        items={data}
        styles={style({ width: 'full', height: 240 })}
      >
        {(item: Node) => renderItem(item, values.icons as boolean)}
      </TreeView>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          TreeView mostra uma <b>hierarquia que abre e fecha</b>: pastas, categorias, camadas.
        </>
      }
      sections={[
        {
          title: 'Árvore só quando há níveis',
          good: {
            caption: 'Conteúdo aninhado, cada nível com a seta.',
            node: (
              <TreeView aria-label="Arquivos" defaultExpandedKeys={['projetos']} items={data} styles={style({ width: 'full', height: 180 })}>
                {(item: Node) => renderItem(item, true)}
              </TreeView>
            ),
          },
          bad: {
            caption: 'Uma lista sem níveis é um ListView.',
            node: (
              <TreeView aria-label="Frutas" styles={style({ width: 'full', height: 120 })}>
                <TreeViewItem textValue="Caju">
                  <TreeViewItemContent>Caju</TreeViewItemContent>
                </TreeViewItem>
                <TreeViewItem textValue="Umbu">
                  <TreeViewItemContent>Umbu</TreeViewItemContent>
                </TreeViewItem>
              </TreeView>
            ),
          },
        },
      ]}
      tips={['Todo item com filhos mostra o botão de abrir.', 'Escolha ícones que combinem com o tipo do item.', 'Uma raiz que não informa nada pode virar título de seção.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Collection', ...(v.icons ? ['Text'] : []), 'TreeView', 'TreeViewItem', 'TreeViewItemContent'],
      icons: v.icons ? ['File', 'Folder'] : [],
      setup: [
        line('const items = ['),
        line("  { id: 'projetos', name: 'Projetos', children: [{ id: 'orcamento', name: 'Orçamento', children: [] }] },"),
        line("  { id: 'fotos', name: 'Fotos', children: [] },"),
        line(']'),
        line('type Node = { id: string; name: string; children: Node[] }'),
        line('const renderItem = (item: Node) => ('),
        line('  <TreeViewItem id={item.id} textValue={item.name}>'),
        line('    <TreeViewItemContent>'),
        ...(v.icons ? [line('      {item.children.length ? <Folder /> : <File />}', 'icons'), line('      <Text>{item.name}</Text>', 'icons')] : [line('      {item.name}')]),
        line('    </TreeViewItemContent>'),
        line('    <Collection items={item.children}>{renderItem}</Collection>'),
        line('  </TreeViewItem>'),
        line(')'),
      ],
      body: jsx(
        'TreeView',
        [
          line('aria-label="Arquivos"'),
          str('selectionMode', v.selectionMode, 'none'),
          str('selectionStyle', v.selectionStyle, 'checkbox'),
          v.isDisabled ? { key: 'isDisabled', text: "disabledKeys={['fotos']}" } : false,
          line("defaultExpandedKeys={['projetos']}"),
          line('items={items}'),
          line("styles={style({ width: 'full', height: 240 })}"),
        ],
        [line('{renderItem}')],
      ),
    }),
  props: propTable<Props>()([
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Nós a partir de dados.' },
    { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Se dá para selecionar.' },
    { name: 'selectionStyle', type: "'checkbox' | 'highlight'", default: "'checkbox'", description: 'Como marcar o selecionado.' },
    { name: 'selectedKeys', type: 'Iterable<Key>', default: '—', description: 'Selecionados (controlado).' },
    { name: 'onSelectionChange', type: '(keys) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'defaultExpandedKeys', type: 'Iterable<Key>', default: '—', description: 'Abertos no começo.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Desativados.' },
    { name: 'onAction', type: '(key: Key) => void', default: '—', description: 'Chamado ao acionar um item.' },
    { name: 'renderActionBar', type: '(keys) => ReactElement', default: '—', description: 'ActionBar para os selecionados.' },
    { name: 'renderEmptyState', type: '() => ReactNode', default: '—', description: 'O que mostrar sem itens.' },
  ]),
}

export default doc
