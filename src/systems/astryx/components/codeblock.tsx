import { CodeBlock, type CodeBlockProps } from '@astryxdesign/core/CodeBlock'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const sample = `interface Pedido {
  id: number
  cliente: string
  total: number
}

export function somar(pedidos: Pedido[]) {
  return pedidos.reduce((soma, p) => soma + p.total, 0)
}

const hoje: Pedido[] = []
console.log(somar(hoje))`

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'pedidos.ts'),
    choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]),
    choice('container', 'Moldura', 'card', [['card', 'Cartão'], ['section', 'Seção']]),
    bool('hasLineNumbers', 'Números de linha', true),
    bool('highlightLines', 'Destacar linhas 7 a 9'),
    bool('isWrapped', 'Quebrar linhas'),
    bool('isCollapsible', 'Recolhível'),
    bool('maxHeight', 'Altura máxima'),
    bool('hasCopyButton', 'Botão de copiar', true),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <CodeBlock
        code={sample}
        language="ts"
        title={String(values.title) || undefined}
        size={values.size as CodeBlockProps['size']}
        container={values.container as CodeBlockProps['container']}
        hasLineNumbers={values.hasLineNumbers as boolean}
        highlightLines={values.highlightLines ? [7, 8, 9] : undefined}
        isWrapped={values.isWrapped as boolean}
        isCollapsible={values.isCollapsible as boolean}
        maxHeight={values.maxHeight ? 140 : undefined}
        hasCopyButton={values.hasCopyButton as boolean}
        width="100%"
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>CodeBlock mostra <b>código de várias linhas</b> com cores de sintaxe e botão de copiar.</>}
      sections={[
        {
          title: 'Números de linha',
          good: { caption: 'Um comando curto dispensa numeração.', node: <CodeBlock code="npm install @astryxdesign/core" language="bash" /> },
          bad: { caption: 'Numerar uma linha só é ruído.', node: <CodeBlock code="npm test" language="bash" hasLineNumbers /> },
        },
      ]}
      tips={['Informe a linguagem certa; sem saber, use plaintext.', 'Para limitar a altura use maxHeight, não um contêiner com rolagem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CodeBlock'],
      setup: ["const codigo = `const total = 40 + 2`", ''],
      body: jsx('CodeBlock', [
        line('code={codigo}'),
        line('language="ts"'),
        str('title', v.title, ''),
        str('size', v.size, 'md'),
        str('container', v.container, 'card'),
        flag('hasLineNumbers', v.hasLineNumbers),
        flag('highlightLines', v.highlightLines, 'highlightLines={[1]}'),
        flag('isWrapped', v.isWrapped),
        flag('isCollapsible', v.isCollapsible),
        flag('maxHeight', v.maxHeight, 'maxHeight={140}'),
        !v.hasCopyButton && line('hasCopyButton={false}', 'hasCopyButton'),
      ]),
    }),
  props: propTable<CodeBlockProps>()([
    { name: 'code', type: 'string', default: '—', description: 'O código.' },
    { name: 'language', type: 'string', default: "'plaintext'", description: 'Linguagem das cores.' },
    { name: 'title', type: 'string', default: '—', description: 'Nome do arquivo no cabeçalho.' },
    { name: 'hasLineNumbers', type: 'boolean', default: 'false', description: 'Numeração.' },
    { name: 'highlightLines', type: 'number[]', default: '—', description: 'Linhas realçadas.' },
    { name: 'isDiff', type: 'boolean', default: 'false', description: 'Linhas com + e − como alteração.' },
    { name: 'isWrapped', type: 'boolean', default: 'false', description: 'Quebra linhas longas.' },
    { name: 'isCollapsible', type: 'boolean', default: 'false', description: 'Recolhe o corpo (a partir de 10 linhas).' },
    { name: 'maxHeight', type: 'number | string', default: '—', description: 'Altura antes de rolar.' },
    { name: 'hasCopyButton', type: 'boolean', default: 'true', description: 'Botão de copiar.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho do texto.' },
    { name: 'container', type: "'card' | 'section'", default: "'card'", description: 'Moldura.' },
    { name: 'width', type: 'string', default: "'fit-content'", description: 'Largura.' },
  ]),
}

export default doc
