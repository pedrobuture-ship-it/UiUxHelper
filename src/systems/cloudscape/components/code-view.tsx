import CodeView, { type CodeViewProps } from '@cloudscape-design/code-view/code-view'
import javascript from '@cloudscape-design/code-view/highlight/javascript'
import CopyToClipboard from '@cloudscape-design/components/copy-to-clipboard'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const source = `const queue = await createQueue({
  name: 'pedidos',
  retentionDays: 4,
  description: 'Recebe os pedidos da loja e guarda até o processamento.',
})`

function Demo({ values }: { values: Values }) {
  return (
    <div className="cs-wide">
      <CodeView
        ariaLabel="Criação de uma fila"
        content={source}
        highlight={values.highlight ? javascript : undefined}
        lineNumbers={values.lineNumbers as boolean}
        wrapLines={values.wrapLines as boolean}
        actions={values.copy ? <CopyToClipboard variant="icon" textToCopy={source} copyButtonAriaLabel="Copiar código" copySuccessText="Código copiado" copyErrorText="Não foi possível copiar" /> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('highlight', 'Realce de sintaxe', true, { prop: 'highlight' }),
    bool('lineNumbers', 'Números de linha', true),
    bool('wrapLines', 'Quebra de linha'),
    bool('copy', 'Botão de copiar', true, { prop: 'actions' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra um trecho de código <b>para ler e copiar</b>. Para editar, use Code editor.
        </>
      }
      sections={[
        {
          title: 'Copiar',
          good: { caption: 'Com botão de copiar.', node: <Demo values={{ highlight: true, copy: true, wrapLines: true }} /> },
          bad: { caption: 'Sem realce nem botão, dá mais trabalho.', node: <Demo values={{}} /> },
        },
      ]}
      tips={['Números de linha ajudam quando o texto em volta cita uma linha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CodeView', ...(v.copy ? ['CopyToClipboard'] : [])],
      extraImports: [on('highlight', v.highlight, "import javascript from '@cloudscape-design/code-view/highlight/javascript'")],
      setup: ["const source = `const queue = await createQueue({ name: 'pedidos' })`"],
      body: [
        '<CodeView',
        '  ariaLabel="Criação de uma fila"',
        '  content={source}',
        on('highlight', v.highlight, '  highlight={javascript}'),
        on('lineNumbers', v.lineNumbers, '  lineNumbers'),
        on('wrapLines', v.wrapLines, '  wrapLines'),
        on('copy', v.copy, '  actions={<CopyToClipboard variant="icon" textToCopy={source} copyButtonAriaLabel="Copiar" copySuccessText="Copiado" copyErrorText="Falha ao copiar" />}'),
        '/>',
      ],
    }),
  props: propTable<CodeViewProps>()([
    { name: 'content', type: 'string', default: '—', description: 'O código.' },
    { name: 'highlight', type: '(code) => ReactNode', default: '—', description: 'Realce; o pacote traz funções prontas por linguagem.' },
    { name: 'lineNumbers', type: 'boolean', default: '—', description: 'Numera as linhas.' },
    { name: 'wrapLines', type: 'boolean', default: '—', description: 'Quebra linhas longas.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Botões, como o de copiar.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome do trecho.' },
  ]),
}

export default doc
