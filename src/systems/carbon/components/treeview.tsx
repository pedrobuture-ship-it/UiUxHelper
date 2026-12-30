import { TreeNode, TreeView, type TreeViewProps } from '@carbon/react'
import { Document, Folder } from '@carbon/icons-react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [choice('size', 'Altura', 'sm', ['xs', 'sm']), bool('icons', 'Ícones', true, { prop: 'renderIcon' }), bool('multiselect', 'Seleção múltipla', false, { hint: 'Use Ctrl ou Cmd ao clicar.' }), bool('hideLabel', 'Esconder o título')],
  Preview: ({ values }) => {
    const folder = values.icons ? Folder : undefined
    const file = values.icons ? Document : undefined
    return (
      <div style={{ width: 280, textAlign: 'left' }}>
        <TreeView label="Projeto" size={values.size as TreeViewProps['size']} multiselect={values.multiselect as boolean} hideLabel={values.hideLabel as boolean}>
          <TreeNode id="src" label="src" renderIcon={folder} isExpanded>
            <TreeNode id="app" label="App.tsx" renderIcon={file} />
            <TreeNode id="comp" label="components" renderIcon={folder}>
              <TreeNode id="btn" label="Button.tsx" renderIcon={file} />
            </TreeNode>
          </TreeNode>
          <TreeNode id="pkg" label="package.json" renderIcon={file} />
        </TreeView>
      </div>
    )
  },
  Usage: () => <Usage intro="Hierarquia que se abre e fecha: arquivos, categorias, estruturas." tips={['Funciona com as setas do teclado.', 'Para até dois níveis de navegação, o SideNav é mais claro.']} />,
  code: (v) => example({ imports: ['TreeNode', 'TreeView'], extraImports: [v.icons ? { key: 'icons', text: "import { Document, Folder } from '@carbon/icons-react'" } : false], body: jsx('TreeView', [{ text: 'label="Projeto"' }, str('size', v.size, 'sm'), flag('multiselect', v.multiselect), flag('hideLabel', v.hideLabel)], [line(`<TreeNode id="src" label="src"${v.icons ? ' renderIcon={Folder}' : ''} isExpanded>`, 'icons'), line(`  <TreeNode id="app" label="App.tsx"${v.icons ? ' renderIcon={Document}' : ''} />`, 'icons'), line('</TreeNode>')]) }),
  props: propTable<TreeViewProps>()([
    { name: 'label', type: 'string', default: 'obrigatório', description: 'Nome da árvore.' },
    { name: 'size', type: "'xs' | 'sm'", default: "'sm'", description: 'Altura dos nós.' },
    { name: 'multiselect', type: 'boolean', default: 'false', description: 'Vários selecionados.' },
    { name: 'hideLabel', type: 'boolean', default: 'false', description: 'Título só para leitor de tela.' },
    { name: 'onSelect', type: 'função', default: '—', description: 'Ao selecionar.' },
  ]),
}
export default doc
