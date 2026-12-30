import { useState } from 'react'
import { ClipboardCopyButton, CodeBlock, CodeBlockAction, CodeBlockCode, type CodeBlockProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines, state, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [copied, setCopied] = useState(false)
  const command = String(values.command)
  return (
    <div className="ptf-wide">
      <CodeBlock
        actions={
          values.copy ? (
            <CodeBlockAction>
              <ClipboardCopyButton
                id="pf-cb-copiar"
                aria-label="Copiar o comando"
                variant="plain"
                exitDelay={copied ? 1500 : 600}
                onTooltipHidden={() => setCopied(false)}
                onClick={() => {
                  navigator.clipboard.writeText(command)
                  setCopied(true)
                }}
              >
                {copied ? 'Copiado' : 'Copiar'}
              </ClipboardCopyButton>
            </CodeBlockAction>
          ) : undefined
        }
      >
        <CodeBlockCode>{command}</CodeBlockCode>
      </CodeBlock>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('command', 'Código', 'oc apply -f implantacao.yaml'),
    bool('copy', 'Botão de copiar', true, { prop: 'actions' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um trecho de código ou comando <b>somente leitura</b>, em fonte monoespaçada, com ações como copiar.
        </>
      }
      sections={[
        {
          title: 'Comando para colar',
          good: { caption: 'Só o comando, com o botão de copiar.', node: <Demo values={{ command: 'oc get pods', copy: true }} /> },
          bad: { caption: 'O sinal de prompt vai junto na cópia e quebra o comando.', node: <Demo values={{ command: '$ oc get pods', copy: true }} /> },
        },
      ]}
      tips={['Para editar código, use o editor (Code editor).', 'Uma linha curta que só precisa ser copiada cabe no Clipboard copy.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CodeBlock', 'CodeBlockCode', ...(v.copy ? ['CodeBlockAction', 'ClipboardCopyButton'] : [])],
      extraImports: [!!v.copy && useStateImport],
      setup: [...lines([`const command = ${JSON.stringify(String(v.command))}`, 'command']), ...(v.copy ? [state('copied', 'false')] : [])],
      body: v.copy
        ? lines(
            ['<CodeBlock', 'copy'],
            '  actions={',
            '    <CodeBlockAction>',
            "      <ClipboardCopyButton id=\"copiar\" aria-label=\"Copiar o comando\" variant=\"plain\" onClick={() => { navigator.clipboard.writeText(command); setCopied(true) }} onTooltipHidden={() => setCopied(false)}>",
            "        {copied ? 'Copiado' : 'Copiar'}",
            '      </ClipboardCopyButton>',
            '    </CodeBlockAction>',
            '  }',
            '>',
            '  <CodeBlockCode>{command}</CodeBlockCode>',
            '</CodeBlock>',
          )
        : lines('<CodeBlock>', '  <CodeBlockCode>{command}</CodeBlockCode>', '</CodeBlock>'),
    }),
  props: propTable<CodeBlockProps>()([
    { name: 'actions', type: 'ReactNode', default: '—', description: 'CodeBlockAction com botões.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'CodeBlockCode com o texto.' },
  ]),
}

export default doc
