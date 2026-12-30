import { CodeDiff, type CodeDiffProps } from '@astryxdesign/core/CodeDiff'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const before = `export const frete = (total: number) => {
  if (total > 200) return 0
  return 25
}`
const after = `export const frete = (total: number, assinante = false) => {
  if (assinante || total > 150) return 0
  return 19
}`

const doc: ComponentDoc = {
  controls: [
    choice('viewMode', 'Vista', 'unified', [['unified', 'Uma coluna'], ['split', 'Lado a lado']]),
    choice('changeIndicator', 'Marca', 'classic', [['classic', '+ e −'], ['bars', 'Barras'], ['none', 'Nenhuma']]),
    choice('inlineHighlight', 'Realce na linha', 'word', [['word', 'Palavra'], ['char', 'Letra'], ['none', 'Nenhum']]),
    bool('hasLineNumbers', 'Números de linha', true),
    bool('hasChangeBackground', 'Fundo colorido', true),
    bool('isWrapped', 'Quebrar linhas'),
    bool('collapsible', 'Recolhível', true),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <CodeDiff
        source={{ before, after, path: 'src/frete.ts' }}
        viewMode={values.viewMode as CodeDiffProps['viewMode']}
        changeIndicator={values.changeIndicator as CodeDiffProps['changeIndicator']}
        inlineHighlight={values.inlineHighlight as CodeDiffProps['inlineHighlight']}
        hasLineNumbers={values.hasLineNumbers as boolean}
        hasChangeBackground={values.hasChangeBackground as boolean}
        isWrapped={values.isWrapped as boolean}
        collapsible={values.collapsible as boolean}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>CodeDiff mostra o que <b>mudou num arquivo</b>, para telas de revisão de código.</>}
      sections={[
        {
          title: 'Tamanho do trecho',
          good: { caption: 'Um arquivo por CodeDiff, com caminho e contagem.', node: <CodeDiff source={{ before: 'const taxa = 25', after: 'const taxa = 19', path: 'taxa.ts' }} collapsible={false} /> },
          bad: { caption: 'Uma troca pequena numa conversa fica melhor num CodeBlock com isDiff.', node: <div>cabeçalho de arquivo para mudar uma palavra num chat</div> },
        },
      ]}
      tips={['Para um diff inteiro do git, splitUnifiedDiff separa os arquivos.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CodeDiff'],
      body: jsx('CodeDiff', [
        line("source={{ before: 'const taxa = 25', after: 'const taxa = 19', path: 'src/taxa.ts' }}"),
        str('viewMode', v.viewMode, 'unified'),
        str('changeIndicator', v.changeIndicator, 'classic'),
        str('inlineHighlight', v.inlineHighlight, 'word'),
        !v.hasLineNumbers && line('hasLineNumbers={false}', 'hasLineNumbers'),
        !v.hasChangeBackground && line('hasChangeBackground={false}', 'hasChangeBackground'),
        flag('isWrapped', v.isWrapped),
        !v.collapsible && line('collapsible={false}', 'collapsible'),
      ]),
    }),
  props: propTable<CodeDiffProps>()([
    { name: 'source', type: '{ before, after, path? } | { patch }', default: '—', description: 'Duas versões ou um patch.' },
    { name: 'viewMode', type: "'unified' | 'split'", default: "'unified'", description: 'Disposição.' },
    { name: 'language', type: 'string', default: 'pelo nome do arquivo', description: 'Cores de sintaxe.' },
    { name: 'changeIndicator', type: "'classic' | 'bars' | 'none'", default: "'classic'", description: 'Marca das linhas mudadas.' },
    { name: 'inlineHighlight', type: "'word' | 'char' | 'none'", default: "'word'", description: 'Realce dentro da linha.' },
    { name: 'hasLineNumbers', type: 'boolean', default: 'true', description: 'Numeração.' },
    { name: 'hasChangeBackground', type: 'boolean', default: 'true', description: 'Fundo nas linhas mudadas.' },
    { name: 'isWrapped', type: 'boolean', default: 'false', description: 'Quebra linhas.' },
    { name: 'collapsible', type: 'boolean | objeto', default: 'true', description: 'Cabeçalho recolhe o conteúdo.' },
    { name: 'renderLineAnnotation', type: '(ref) => ReactNode', default: '—', description: 'Comentários sob uma linha.' },
  ]),
}

export default doc
