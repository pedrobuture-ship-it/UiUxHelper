import { CodeSnippet, type CodeSnippetProps } from '@carbon/react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const long = `const total = pedidos
  .filter((p) => p.pago)
  .reduce((soma, p) => soma + p.valor, 0)

console.log(total)
`.repeat(3)

const content = (type: unknown) => (type === 'multi' ? long : type === 'inline' ? 'npm run dev' : 'npm install @carbon/react')

const Demo = ({ values }: { values: Values }) => (
  <div style={{ width: values.type === 'inline' ? undefined : '100%', maxWidth: 420 }}>
    <CodeSnippet
      type={values.type as CodeSnippetProps['type']}
      feedback="Copiado!"
      copyButtonDescription="Copiar"
      showMoreText="Mostrar mais"
      showLessText="Mostrar menos"
      hideCopyButton={values.hideCopyButton as boolean}
      wrapText={values.wrapText as boolean}
    >
      {content(values.type)}
    </CodeSnippet>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'single', [['inline', 'Em linha', 'Dentro de uma frase; o clique copia.'], ['single', 'Uma linha', 'Um comando.'], ['multi', 'Várias', 'Um bloco, que se expande.']]),
    bool('hideCopyButton', 'Sem botão copiar'),
    bool('wrapText', 'Quebrar linhas'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Mostra código ou comandos com botão de copiar."
      sections={[
        {
          title: 'Tamanho',
          good: { caption: 'Um comando curto numa linha.', node: <CodeSnippet type="single">npm run build</CodeSnippet> },
          bad: { caption: 'Comandos grudados numa linha só.', node: <CodeSnippet type="single">npm install && npm run build && npm run preview && npm test</CodeSnippet> },
        },
      ]}
    />
  ),
  code: (v) => example({ imports: ['CodeSnippet'], body: jsx('CodeSnippet', [str('type', v.type, 'single'), flag('hideCopyButton', v.hideCopyButton), flag('wrapText', v.wrapText)], [line('npm install @carbon/react')]) }),
  props: propTable<CodeSnippetProps>()([
    { name: 'type', type: "'inline' | 'single' | 'multi'", default: "'single'", description: 'Formato.' },
    { name: 'feedback', type: 'string', default: "'Copied!'", description: 'Confirmação da cópia.' },
    { name: 'hideCopyButton', type: 'boolean', default: 'false', description: 'Esconde o copiar.' },
    { name: 'wrapText', type: 'boolean', default: 'false', description: 'Quebra linhas longas.' },
    { name: 'maxCollapsedNumberOfRows', type: 'number', default: '15', description: 'Linhas visíveis antes de expandir (multi).' },
  ]),
}
export default doc
