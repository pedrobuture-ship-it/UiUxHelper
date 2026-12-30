import { Tree, type TreeProps } from 'antd'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const treeData = [
  {
    key: 'loja',
    title: 'Loja',
    children: [
      { key: 'vendas', title: 'Vendas', children: [{ key: 'ana', title: 'Ana Lima', isLeaf: true }, { key: 'bruno', title: 'Bruno Reis', isLeaf: true }] },
      { key: 'estoque', title: 'Estoque', children: [{ key: 'carla', title: 'Carla Melo', isLeaf: true }] },
    ],
  },
]

const doc: ComponentDoc = {
  controls: [
    bool('directory', 'Estilo de pastas', false, { prop: 'Tree.DirectoryTree' }),
    bool('checkable', 'Caixas de marcar', false, { hint: 'Marcar o pai marca os filhos.' }),
    bool('showLine', 'Linhas de ligação'),
    bool('multiple', 'Selecionar várias', false, { hint: 'Com Ctrl ou ⌘.' }),
    bool('blockNode', 'Linha inteira clicável'),
    bool('defaultExpandAll', 'Tudo aberto', true),
    bool('disabled', 'Desativada'),
  ],
  Preview: ({ values: v }) => {
    const props: TreeProps = {
      checkable: v.checkable as boolean,
      showLine: v.showLine as boolean,
      multiple: v.multiple as boolean,
      blockNode: v.blockNode as boolean,
      defaultExpandAll: v.defaultExpandAll as boolean,
      defaultExpandedKeys: ['loja'],
      disabled: v.disabled as boolean,
      treeData,
    }
    return <div className="an-field">{v.directory ? <Tree.DirectoryTree key={`${v.defaultExpandAll}`} {...props} /> : <Tree key={`${v.defaultExpandAll}`} {...props} />}</div>
  },
  Usage: () => (
    <Usage
      intro={<>Dados em <b>hierarquia</b>: pastas, organograma, categorias. Abre, fecha, seleciona e marca.</>}
      sections={[
        {
          title: 'Precisa ser árvore?',
          good: { caption: 'Níveis de verdade, que a pessoa percorre.', node: <Tree defaultExpandAll treeData={[{ key: 'a', title: 'Documentos', children: [{ key: 'b', title: 'Contratos' }] }]} /> },
          bad: { caption: 'Um nível só é uma lista.', node: <Tree treeData={[{ key: 'a', title: 'Contratos' }, { key: 'b', title: 'Notas' }]} /> },
        },
      ]}
      tips={['Em árvores grandes, defina height: a rolagem vira virtual.', 'Para escolher dentro de um campo, TreeSelect.', 'Arrastar (draggable) exige tratar onDrop e reordenar os dados.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tree'],
      setup: lines('const treeData = [', "  { key: 'loja', title: 'Loja', children: [{ key: 'vendas', title: 'Vendas' }, { key: 'estoque', title: 'Estoque' }] },", ']', ''),
      body: jsx(v.directory ? 'Tree.DirectoryTree' : 'Tree', [
        flag('checkable', v.checkable),
        flag('showLine', v.showLine),
        flag('multiple', v.multiple),
        flag('blockNode', v.blockNode),
        flag('defaultExpandAll', v.defaultExpandAll),
        flag('disabled', v.disabled),
        line('treeData={treeData}', 'directory'),
      ]),
    }),
  props: propTable<TreeProps>()([
    { name: 'treeData', type: '{ key, title, children }[]', default: '—', description: 'Os nós.' },
    { name: 'checkable', type: 'boolean', default: 'false', description: 'Caixas de marcar.' },
    { name: 'checkedKeys', type: 'chaves', default: '[]', description: 'Marcados, controlado.' },
    { name: 'selectedKeys', type: 'chaves', default: '—', description: 'Selecionados, controlado.' },
    { name: 'defaultExpandedKeys', type: 'chaves', default: '[]', description: 'Abertos no início.' },
    { name: 'defaultExpandAll', type: 'boolean', default: 'false', description: 'Abre tudo.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Várias seleções.' },
    { name: 'showLine', type: 'boolean | objeto', default: 'false', description: 'Linhas.' },
    { name: 'blockNode', type: 'boolean', default: 'false', description: 'Nó ocupa a linha.' },
    { name: 'draggable', type: 'boolean | função | objeto', default: 'false', description: 'Arrastar nós.' },
    { name: 'height', type: 'number', default: '—', description: 'Rolagem virtual.' },
    { name: 'loadData', type: '(nó) => Promise', default: '—', description: 'Carrega filhos sob demanda.' },
  ]),
}

export default doc
