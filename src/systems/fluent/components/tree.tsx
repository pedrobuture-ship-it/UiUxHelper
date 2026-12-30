import { Tree, TreeItem, TreeItemLayout, type TreeProps } from '@fluentui/react-components'
import { choice, variant } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const toProps = (v: Values) => ({
  appearance: v.appearance as TreeProps['appearance'],
  size: v.size as TreeProps['size'],
  selectionMode: v.selectionMode === 'none' ? undefined : (v.selectionMode as 'single' | 'multiselect'),
})

function Folders(props: Omit<TreeProps, 'aria-label'>) {
  return (
    <Tree {...props} aria-label="Arquivos" defaultOpenItems={['documentos']}>
      <TreeItem itemType="branch" value="documentos">
        <TreeItemLayout>Documentos</TreeItemLayout>
        <Tree>
          <TreeItem itemType="leaf" value="contrato">
            <TreeItemLayout>Contrato.pdf</TreeItemLayout>
          </TreeItem>
          <TreeItem itemType="leaf" value="notas">
            <TreeItemLayout>Notas.txt</TreeItemLayout>
          </TreeItem>
        </Tree>
      </TreeItem>
      <TreeItem itemType="branch" value="fotos">
        <TreeItemLayout>Fotos</TreeItemLayout>
        <Tree>
          <TreeItem itemType="leaf" value="bancada">
            <TreeItemLayout>Bancada.jpg</TreeItemLayout>
          </TreeItem>
        </Tree>
      </TreeItem>
    </Tree>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'subtle', {
      subtle: 'O padrão.',
      'subtle-alpha': 'Fundo translúcido ao passar o mouse.',
      transparent: 'Sem fundo ao passar o mouse.',
    }),
    choice('size', 'Tamanho', 'medium', [['small', 'P', 'Recuo de 12px.'], ['medium', 'M', 'Recuo de 24px.']]),
    choice('selectionMode', 'Seleção', 'none', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiselect', 'Várias', 'Marcar o pai marca os filhos.']]),
  ],

  Preview: ({ values }) => (
    <div style={{ width: 260 }}>
      <Folders key={String(values.selectionMode)} {...toProps(values)} />
    </div>
  ),
  Sample: ({ option }) => (
    <Tree appearance={option as TreeProps['appearance']} aria-label={option} size="small">
      <TreeItem itemType="leaf" value="a">
        <TreeItemLayout>Item</TreeItemLayout>
      </TreeItem>
    </Tree>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>dados em hierarquia</b>, como pastas ou categorias. Para só esconder e mostrar seções, use{' '}
          <b>Accordion</b>.
        </>
      }
      tips={[
        'Dê um aria-label à árvore.',
        'Rótulos curtos e com o mesmo padrão: todos ações ou todos nomes.',
        'No máximo uma ou duas ações rápidas, disponíveis também num menu.',
        'Só corte um nome se a diferença aparecer no começo, com tooltip.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Tree', 'TreeItem', 'TreeItemLayout'],
      body: jsx(
        'Tree',
        [str('appearance', v.appearance, 'subtle'), str('size', v.size, 'medium'), str('selectionMode', v.selectionMode, 'none'), { text: 'aria-label="Arquivos"' }],
        [
          line('<TreeItem itemType="branch" value="documentos">'),
          line('  <TreeItemLayout>Documentos</TreeItemLayout>'),
          line('  <Tree>'),
          line('    <TreeItem itemType="leaf" value="contrato">'),
          line('      <TreeItemLayout>Contrato.pdf</TreeItemLayout>'),
          line('    </TreeItem>'),
          line('  </Tree>'),
          line('</TreeItem>'),
        ],
      ),
    }),

  props: propTable<TreeProps>()([
    { name: 'appearance', type: "'subtle' | 'subtle-alpha' | 'transparent'", default: "'subtle'", description: 'Estilo dos itens.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho e recuo.' },
    { name: 'selectionMode', type: "'single' | 'multiselect'", default: '—', description: 'Permite selecionar.' },
    { name: 'openItems', type: 'Iterable<string>', default: '—', description: 'Ramos abertos, quando controlado.' },
    { name: 'defaultOpenItems', type: 'Iterable<string>', default: '—', description: 'Ramos abertos no início.' },
    { name: 'onOpenChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
  ]),
}

export default doc
