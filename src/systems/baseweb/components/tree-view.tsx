import { useState } from 'react'
import { toggleIsExpanded, TreeView, type TreeNodeData, type TreeViewProps } from 'baseui/tree-view'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const initial: TreeNodeData[] = [
  { id: 1, label: 'Brasil', isExpanded: true, children: [{ id: 2, label: 'São Paulo', isExpanded: true, children: [{ id: 3, label: 'Campinas' }, { id: 4, label: 'Santos' }] }, { id: 5, label: 'Bahia', children: [{ id: 6, label: 'Salvador' }] }] },
  { id: 7, label: 'Chile', children: [{ id: 8, label: 'Santiago' }] },
]

function Demo({ values }: { values: Values }) {
  const [data, setData] = useState(initial)
  return (
    <div style={{ width: 280 }}>
      <TreeView data={data} indentGuides={values.indentGuides as boolean} singleExpanded={values.singleExpanded as boolean} onToggle={(node) => setData((prev) => toggleIsExpanded(prev, node))} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('indentGuides', 'Linhas de nível'), bool('singleExpanded', 'Abrir um por vez')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Árvore que abre e fecha níveis, para hierarquias como pastas ou regiões." tips={['As setas do teclado percorrem e abrem os níveis.', 'Para só dois níveis, um Accordion costuma bastar.']} />,
  code: (v) =>
    example({
      from: 'tree-view',
      imports: ['toggleIsExpanded', 'TreeView', 'type TreeNodeData'],
      extraImports: [useStateImport],
      setup: [
        line('const [data, setData] = useState<TreeNodeData[]>(['),
        line("  { id: 1, label: 'Brasil', isExpanded: true, children: [{ id: 2, label: 'Bahia' }] },"),
        line("  { id: 3, label: 'Chile' },"),
        line('])'),
      ],
      body: jsx('TreeView', [{ text: 'data={data}' }, { text: 'onToggle={(node) => setData((prev) => toggleIsExpanded(prev, node))}' }, flag('indentGuides', v.indentGuides), flag('singleExpanded', v.singleExpanded)]),
    }),
  props: propTable<TreeViewProps>()([
    { name: 'data', type: 'TreeNodeData[]', default: 'obrigatório', description: 'Nós com id, label, isExpanded e children.' },
    { name: 'onToggle', type: '(nó) => void', default: '—', description: 'Abrir ou fechar.' },
    { name: 'indentGuides', type: 'boolean', default: 'false', description: 'Linhas que marcam os níveis.' },
    { name: 'singleExpanded', type: 'boolean', default: 'false', description: 'Fecha os outros ao abrir um.' },
    { name: 'renderAll', type: 'boolean', default: 'false', description: 'Monta também os níveis fechados.' },
  ]),
}
export default doc
