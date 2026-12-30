import { TreeView } from '@primer/react'
import { FileIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState('src/app.tsx')
  const file = (id: string, name: string) => (
    <TreeView.Item key={id} id={id} current={current === id} onSelect={() => setCurrent(id)}>
      {values.icons ? <TreeView.LeadingVisual><FileIcon /></TreeView.LeadingVisual> : null}
      {name}
    </TreeView.Item>
  )
  return (
    <nav aria-label="Arquivos" style={{ width: 'min(260px, 100%)' }}>
      <TreeView aria-label="Arquivos" flat={values.flat as boolean}>
        {values.flat ? (
          [file('README.md', 'README.md'), file('package.json', 'package.json'), file('LICENSE', 'LICENSE')]
        ) : (
          <>
            <TreeView.Item id="src" defaultExpanded>
              <TreeView.LeadingVisual><TreeView.DirectoryIcon /></TreeView.LeadingVisual>
              src
              <TreeView.SubTree>
                {file('src/app.tsx', 'app.tsx')}
                {file('src/main.tsx', 'main.tsx')}
              </TreeView.SubTree>
            </TreeView.Item>
            {file('README.md', 'README.md')}
          </>
        )}
      </TreeView>
    </nav>
  )
}

const doc: ComponentDoc = {
  controls: [bool('icons', 'Ícones de arquivo', true, { prop: false }), bool('flat', 'Sem hierarquia', false)],
  Preview: ({ values }) => <Demo key={String(values.flat)} values={values} />,
  Usage: () => <Usage intro="Árvore de itens aninhados, como arquivos e pastas, com navegação pelo teclado." tips={['Só para dados realmente hierárquicos.', 'Carregue subárvores grandes sob demanda, com o estado loading da SubTree.']} />,
  code: (v) =>
    example({
      imports: ['TreeView'],
      body: jsx('TreeView', [{ text: 'aria-label="Arquivos"' }, flag('flat', v.flat)], [
        line('<TreeView.Item id="src" defaultExpanded>'),
        line('  <TreeView.LeadingVisual><TreeView.DirectoryIcon /></TreeView.LeadingVisual>'),
        line('  src'),
        line('  <TreeView.SubTree>'),
        line('    <TreeView.Item id="app" current>'),
        ...(v.icons ? [line('      <TreeView.LeadingVisual><FileIcon /></TreeView.LeadingVisual>', 'icons')] : []),
        line('      app.tsx'),
        line('    </TreeView.Item>'),
        line('  </TreeView.SubTree>'),
        line('</TreeView.Item>'),
      ]),
      extraImports: [!!v.icons && { key: 'icons', text: "import { FileIcon } from '@primer/octicons-react'" }],
    }),
  props: propTable<ComponentProps<typeof TreeView>>()([
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome da árvore.' },
    { name: 'flat', type: 'boolean', default: '—', description: 'Sem recuo de hierarquia.' },
    { name: 'truncate', type: 'boolean', default: 'true', description: 'Corta nomes longos.' },
  ]),
}
export default doc
